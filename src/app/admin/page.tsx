import Admin from "@/components/Admin";
import { createClient } from "@/lib/supabase/server";
export const dynamic="force-dynamic";
export default async function AdminPage(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user) return null;
 const {data:items}=await supabase.from("menu_items").select("id,name,price,category,available").order("category").order("name");
 const {data:profile}=await supabase.from("admin_users").select("role").eq("user_id",user.id).maybeSingle();
 return <><header className="site-header"><h1 className="brand">CREMABONN</h1><p className="tagline">MENU MANAGEMENT</p></header><Admin initialItems={items??[]} role={profile?.role??"manager"} email={user.email??""}/></>;
}
