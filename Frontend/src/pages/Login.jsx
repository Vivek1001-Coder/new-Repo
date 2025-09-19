import React, { useState } from "react";
import { login } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() 
{
    const [form, setForm] = useState({ email: "", password: "" });
    const [msg, setMsg] = useState("");
    const nav = useNavigate();

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        
        e.preventDefault();
        setMsg("Logging in...");
        const res = await login(form);

        if(res?.msg === "Logged in") 
        {
            setMsg("Logged in! Redirecting...");
            setTimeout(() => nav("/dashboard"), 500);
        } 
        else 
        {
            setMsg(res?.msg || "Login failed");
        }
    };

    return (
        <div style={{ maxWidth: 420 }}>
            <h2>Login</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <label>Email</label><br />
                    <input name="email" type="email" value={form.email} onChange={onChange} required />
                </div>
                <div>
                    <label>Password</label><br />
                    <input name="password" type="password" value={form.password} onChange={onChange} required />
                </div>
                <button type="submit">Login</button>
            </form>
            <p>{msg}</p>
        </div>
    );
}
