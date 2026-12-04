import Menu from "@/components/Menu";
export const dynamic = "force-dynamic";
export default async function Home() {
  const { createClient } = await import("@/lib/supabase/server");
  let items = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const supabase = await createClient();
    const { data } = await supabase.from("menu_items").select("id,name,price,category,available").order("category").order("name");
    items = data;
  }
  return <><header className="site-header"><h1 className="brand">CREMABONN</h1><p className="tagline">CAFE · BAKERY · MORE</p><p className="location">INFINITY BENCHMARK · SALT LAKE SECTOR V · KOLKATA</p></header><Menu initialItems={items}/><footer className="site-footer">CREMABONN · A little sweetness in every moment.</footer></>;
}
