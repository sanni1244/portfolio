/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import clientPromise from '@/lib/mongodb';
import { isMediaUrl, PORTFOLIO_TAG, toPublicProfile } from '@/lib/data';

async function getDb() {
  const client = await clientPromise;
  return client.db('portfolioData'); 
}

export async function GET() {
  try {
    const db = await getDb();
    const profile = await db.collection('fe_profile').findOne({ _id: "main_profile" as any });
    
    return NextResponse.json(toPublicProfile(profile));
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const profileData = await request.json();
    delete profileData._id;
    // A /api/media/ link means the stored image is unchanged.
    if (isMediaUrl(profileData.portraitImage)) delete profileData.portraitImage;
    const db = await getDb();
    
    await db.collection('fe_profile').updateOne(
      { _id: "main_profile" as any },
      { $set: profileData },
      { upsert: true }
    );
    
    revalidateTag(PORTFOLIO_TAG);
    revalidatePath('/');
    return NextResponse.json({ message: 'Profile saved successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save profile' }, { status: 500 });
  }
}
