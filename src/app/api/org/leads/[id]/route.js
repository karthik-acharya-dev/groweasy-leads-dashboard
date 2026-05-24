import { NextResponse } from 'next/server';
import { leads, activities } from '../../../mockData';

export async function GET(request, { params }) {
  const { id } = await params;

  const lead = leads.find(l => l.id === id);
  if (!lead) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
  }

  const leadActivities = activities[id] || [];

  return NextResponse.json({
    data: {
      lead,
      activities: leadActivities
    }
  });
}

export async function PATCH(request, { params }) {
  const { id } = await params;
  const body = await request.json();

  const leadIndex = leads.findIndex(l => l.id === id);
  if (leadIndex === -1) {
    return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
  }

  const lead = leads[leadIndex];

  // Update lead fields
  if (body.owner_name !== undefined) {
    lead.owner_name = body.owner_name;
    // Map owners
    const ownersMap = {
      "SHIVAM YADAV": "shivam_yadav_uid",
      "Aiman Shakeel": "aiman_shakeel_uid",
      "Mehak Agrawal": "mehak_agrawal_uid",
      "Vidhi Shingala": "vidhi_shingala_uid"
    };
    lead.owner_uid = ownersMap[body.owner_name] || lead.owner_uid;
  }

  if (body.crm !== undefined) {
    lead.crm = {
      ...lead.crm,
      ...body.crm
    };
  }

  leads[leadIndex] = lead;

  return NextResponse.json({
    data: {
      lead,
      activities: activities[id] || []
    }
  });
}
