import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import clientPromise from '@/lib/mongodb';
import { isMediaUrl, PORTFOLIO_TAG, toPublicProject } from '@/lib/data';
import { ObjectId } from 'mongodb';

function refresh() {
  revalidateTag(PORTFOLIO_TAG);
  revalidatePath('/');
}

async function getDb() {
  const client = await clientPromise;
  return client.db('portfolioData'); 
}

export async function GET() {
  try {
    const db = await getDb();
    const projects = await db.collection('fe_projects').find({}).toArray();
    return NextResponse.json(projects.map((p) => toPublicProject(p)));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newProject = await request.json();
    const db = await getDb();
    const result = await db.collection('fe_projects').insertOne(newProject);
    refresh();
    return NextResponse.json({ message: 'Project saved', project: { ...newProject, id: result.insertedId.toString() } });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save project' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const { id, ...body } = await request.json();
    const updateData = { ...body };
    delete updateData._id;
    // A /api/media/ link means the stored image is unchanged.
    if (isMediaUrl(updateData.image)) delete updateData.image;
    const db = await getDb();
    
    await db.collection('fe_projects').updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData }
    );
    
    refresh();
    return NextResponse.json({ message: 'Project updated', project: { id, ...body } });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    const db = await getDb();
    await db.collection('fe_projects').deleteOne({ _id: new ObjectId(id) });
    refresh();
    return NextResponse.json({ message: 'Project deleted' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
