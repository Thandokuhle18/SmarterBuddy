import { supabase } from '../../lib/supabase';

export type CareerSummary = {
  id: string;
  title: string;
  field: string;
  description: string;
  lastVerifiedAt: string;
};
export type CareerDetailsData = CareerSummary & {
  responsibilities: string;
  relevantSubjects: string;
  qualifications: string;
  alternativeRoutes: string | null;
  sourceUrl: string;
};
type CareerRow = {
  id: string;
  title: string;
  field: string;
  description: string;
  responsibilities: string;
  relevant_subjects: string;
  qualifications: string;
  alternative_routes: string | null;
  source_url: string;
  last_verified_at: string;
};

function toSummary(
  row: Pick<CareerRow, 'id' | 'title' | 'field' | 'description' | 'last_verified_at'>,
): CareerSummary {
  return {
    id: row.id,
    title: row.title,
    field: row.field,
    description: row.description,
    lastVerifiedAt: row.last_verified_at,
  };
}

export async function getCareers(): Promise<CareerSummary[]> {
  const { data, error } = await supabase
    .from('careers')
    .select('id,title,field,description,last_verified_at')
    .eq('published', true)
    .order('title');
  if (error) throw error;
  return (
    (data ?? []) as unknown as Array<
      Pick<CareerRow, 'id' | 'title' | 'field' | 'description' | 'last_verified_at'>
    >
  ).map(toSummary);
}

export async function getCareer(careerId: string): Promise<CareerDetailsData | null> {
  const { data, error } = await supabase
    .from('careers')
    .select(
      'id,title,field,description,responsibilities,relevant_subjects,qualifications,alternative_routes,source_url,last_verified_at',
    )
    .eq('id', careerId)
    .eq('published', true)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const row = data as unknown as CareerRow;
  return {
    ...toSummary(row),
    responsibilities: row.responsibilities,
    relevantSubjects: row.relevant_subjects,
    qualifications: row.qualifications,
    alternativeRoutes: row.alternative_routes,
    sourceUrl: row.source_url,
  };
}
