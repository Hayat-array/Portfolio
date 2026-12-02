import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from './admin-auth';
import { getPortfolioDb } from './portfolio-data';

function revalidateAll() {
  try {
    revalidatePath('/');
    revalidatePath('/resumes');
    revalidatePath('/studies');
    revalidatePath('/blogs');
  } catch {
    // ignore if called outside request context
  }
}

export function createCollectionHandlers({
  collectionName,
  getItems,
  defaultIds = [],
  prepareCreate,
  prepareUpdate,
}) {
  async function GET() {
    try {
      const authed = await isAdminAuthenticated();
      if (!authed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const items = await getItems();
      return NextResponse.json({ items });
    } catch (error) {
      console.error(`GET ${collectionName} error:`, error);
      return NextResponse.json({ error: 'Failed to load items' }, { status: 500 });
    }
  }

  async function POST(request) {
    try {
      const authed = await isAdminAuthenticated();
      if (!authed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const body = await request.json();
      const db = await getPortfolioDb(6000);
      const now = new Date().toISOString();
      const generatedId =
        body.id ||
        `${collectionName}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

      const doc = {
        ...(prepareCreate ? prepareCreate(body) : body),
        id: generatedId,
        isDeleted: false,
        createdAt: body.createdAt || now,
        updatedAt: now,
      };

      const result = await db.collection(collectionName).insertOne(doc);
      revalidateAll();
      return NextResponse.json({
        success: true,
        item: { ...doc, _id: result.insertedId.toString() },
      });
    } catch (error) {
      console.error(`POST ${collectionName} error:`, error);
      return NextResponse.json({ error: error.message || 'Failed to create item' }, { status: 500 });
    }
  }

  async function PUT(request) {
    try {
      const authed = await isAdminAuthenticated();
      if (!authed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const body = await request.json();
      const { id, _id, ...rest } = body || {};
      if (!id && !_id) {
        return NextResponse.json({ error: 'Missing item id' }, { status: 400 });
      }

      const db = await getPortfolioDb(6000);
      const now = new Date().toISOString();
      const payload = {
        ...(prepareUpdate ? prepareUpdate(rest) : rest),
        ...(id ? { id } : {}),
        isDeleted: false,
        updatedAt: now,
      };

      const filter = id
        ? { id }
        : ObjectId.isValid(_id)
          ? { _id: new ObjectId(_id) }
          : { _id };

      await db.collection(collectionName).updateOne(
        filter,
        { $set: payload, $setOnInsert: { createdAt: now } },
        { upsert: true }
      );

      revalidateAll();
      return NextResponse.json({ success: true, item: { ...payload, id: id || _id } });
    } catch (error) {
      console.error(`PUT ${collectionName} error:`, error);
      return NextResponse.json({ error: error.message || 'Failed to update item' }, { status: 500 });
    }
  }

  async function DELETE(request) {
    try {
      const authed = await isAdminAuthenticated();
      if (!authed) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const body = await request.json();
      const { id, _id } = body || {};
      if (!id && !_id) {
        return NextResponse.json({ error: 'Missing item id' }, { status: 400 });
      }

      const db = await getPortfolioDb(6000);
      const isStaticDefault = id && defaultIds.includes(id);

      if (isStaticDefault) {
        // Tombstone static default so it stays hidden
        await db.collection(collectionName).updateOne(
          { id },
          { $set: { id, isDeleted: true, updatedAt: new Date().toISOString() } },
          { upsert: true }
        );
      } else {
        const filter = id
          ? { id }
          : ObjectId.isValid(_id)
            ? { _id: new ObjectId(_id) }
            : { _id };
        await db.collection(collectionName).deleteOne(filter);
      }

      revalidateAll();
      return NextResponse.json({ success: true, deleted: id || _id });
    } catch (error) {
      console.error(`DELETE ${collectionName} error:`, error);
      return NextResponse.json({ error: error.message || 'Failed to delete item' }, { status: 500 });
    }
  }

  return { GET, POST, PUT, DELETE };
}
