import { SupabaseClient } from '@supabase/supabase-js';
import { Visit, VisitInput } from './visits-types';

export async function createVisit(visitData: VisitInput, supabase: SupabaseClient) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: new Error('User not authenticated') };
  }

  const { data, error } = await supabase
    .from('visits')
    .insert([
      {
        property_id: visitData.propertyId,
        user_id: user.id,
        agent_id: visitData.agentId,
        visit_date: visitData.visitDate,
        visit_time: visitData.visitTime,
        message: visitData.message,
        status: 'Pending',
      },
    ])
    .select()
    .single();

  if (error) {
    console.error('Error creating visit:', error);
    return { success: false, error };
  }

  return { success: true, data };
}

export async function getAgentAvailability(agentId: string, date: string, supabase: SupabaseClient) {
  const { data, error } = await supabase
    .from('visits')
    .select('visit_time')
    .eq('agent_id', agentId)
    .eq('visit_date', date)
    .neq('status', 'Cancelled');

  if (error) {
    console.error('Error fetching availability:', error);
    return { success: false, error };
  }

  const bookedSlots = data.map((v: { visit_time: string }) => v.visit_time);
  return { success: true, bookedSlots };
}

export function isSlotAvailable(bookedSlots: string[], time: string): boolean {
  // Normalize time format (HH:MM)
  const normalizedTime = time.substring(0, 5);
  const normalizedBookedSlots = bookedSlots.map(s => s.substring(0, 5));
  return !normalizedBookedSlots.includes(normalizedTime);
}

export async function getUserVisits(supabase: SupabaseClient) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: new Error('User not authenticated') };
  }

  const { data, error } = await supabase
    .from('visits')
    .select(`
      *,
      property:properties(*)
    `)
    .eq('user_id', user.id)
    .order('visit_date', { ascending: false });

  if (error) {
    // Fallback for PGRST200
    if (error.code === 'PGRST200' || error.code === '42501') {
      const { data: basicData, error: basicError } = await supabase
        .from('visits')
        .select('*')
        .eq('user_id', user.id)
        .order('visit_date', { ascending: false });
      
      if (basicError) {
        console.error('Error fetching user visits (basic):', basicError);
        return { success: false, error: basicError };
      }

      // Fetch properties manually
      const propertyIds = basicData.map((v: any) => v.property_id).filter(Boolean);
      if (propertyIds.length > 0) {
        // We'll use getProperties to get mapped properties
        // But let's just use a simple select here for brevity or import getProperties
        const { data: props } = await supabase
          .from('properties')
          .select('*')
          .in('id', propertyIds);
        
        if (props) {
          const mappedProps = props.map(p => {
             // We'd ideally use mapDbToProperty here, but for now just basic mapping
             return { ...p, id: p.id }; // Simplified for now
          });

          basicData.forEach((v: any) => {
            v.property = mappedProps.find(p => p.id === v.property_id);
          });
        }
      }
      
      return { success: true, data: basicData };
    }
    console.error('Error fetching user visits:', error);
    return { success: false, error };
  }

  return { success: true, data };
}
