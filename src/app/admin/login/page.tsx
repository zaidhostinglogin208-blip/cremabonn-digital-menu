"use client";
import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";
export default function Login(){
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:FormEvent){e.preventDefault();setError("");setBusy(true);const supabase=createClient();const {error}=await supabase.auth.signInWithPassword({email,password});setBusy(false);if(error){setError("Login failed. Check your credentials or contact the owner.");return;}window.location.href="/admin";}
 return <><header className="site-header"><h1 className="brand">CREMABONN</h1><p className="tagline">ADMIN ACCESS</p></header><main className="login"><h2>Admin Login</h2><p className="intro">Authorized staff only. No public registration.</p><form onSubmit={submit}><label>Email</label><input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} style={{margin:"7px 0 14px"}}/><label>Password</label><input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} style={{margin:"7px 0 14px"}}/>{error&&<p className="error">{error}</p>}<button className="btn" disabled={busy} style={{width:"100%"}}>{busy?"Signing in...":"Sign in securely"}</button></form></main></>;
}
