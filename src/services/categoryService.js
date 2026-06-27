import { supabase } from "./supabase";

export async function getCategories(companyId) {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("company_id", companyId)
    .order("name");

  if (error) throw error;

  return data;
}

export async function createCategory({
  companyId,
  name,
  description,
}) {
  const { data, error } = await supabase
    .from("categories")
    .insert([
      {
        company_id: companyId,
        name,
        description,
      },
    ])
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateCategory({
  id,
  name,
  description,
}) {
  const { data, error } = await supabase
    .from("categories")
    .update({
      name,
      description,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteCategory(id) {
  const { error } = await supabase
    .from("categories")
    .delete()
    .eq("id", id);

  if (error) throw error;
}