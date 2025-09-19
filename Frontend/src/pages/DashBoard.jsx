import React, { useEffect, useState } from "react";
import { getProfile, logout } from "../services/api";

export default function Dashboard() 
{
    const [user, setUser] = useState(null);
    const [msg, setMsg] = useState("Loading...");

    useEffect(() => {
        (async () => {
            const res = await getProfile();
            
            if(res?.email) 
            {
                setUser(res);
                setMsg("");
            }
            else 
            {
                setMsg(res?.msg || "Not authenticated");
            }
        })();
    }, []);

    const handleLogout = async () => {
        await logout();
        window.location.href = "/login";
    };

    if(msg) 
    {
        return <div>{msg}</div>;
    }

    return (
        <div>
            <h2>Dashboard</h2>
            <p>Welcome, {user.name} ({user.email})</p>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
