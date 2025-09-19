import React, { useState } from "react";
import { register } from "../services/api";
import { useNavigate } from "react-router-dom";


export default function Register()
{
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [msg, setMsg] = useState("");
    const nav = useNavigate();

    const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        
        e.preventDefault();
        setMsg("Working...");
        const res = await register(form);
        
        if(res?.msg === "Registered") 
        {
            setMsg("Registered! Redirecting...");
            setTimeout(() => nav("/dashboard"), 700);
        }
        else 
        {
            setMsg(res?.msg || "Something went wrong");
        }
    };

    return (
        <div style={{ maxWidth: 420 }}>
            <h2>Register</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <label>Name</label><br />
                    <input name="name" value={form.name} onChange={onChange} required />
                </div>
                <div>
                    <label>Email</label><br />
                    <input name="email" type="email" value={form.email} onChange={onChange} required />
                </div>
                <div>
                    <label>Password</label><br />
                    <input name="password" type="password" value={form.password} onChange={onChange} required />
                </div>
                <button type="submit">Register</button>
            </form>
            <p>{msg}</p>
        </div>
    );
}
