import { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import React from "react";
import {FaGithubAlt} from "react-icons/fa";

const UserSearch = () => {
    const [userName, setUserName] = useState("");
    const [submittedUserName, setSubmittedUserName] = useState("");

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['users', submittedUserName],
        queryFn: async () => {
            const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/users/${submittedUserName}`);
            if (!res.ok) throw new Error('Unable to fetch users');

            const data = await res.json();

            return data;
        },
        enabled: !!submittedUserName
    })

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmittedUserName(userName.trim())
    }

    return (
        <>
            <form className={`form`}
                  onSubmit={handleSubmit}
            >
                <input type="text"
                       placeholder="Enter GitHub Username..."
                       value={userName}
                       onChange={(e) => setUserName(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>
            {isLoading && <p className="status">Loading...</p>}
            {isError && <p className="status">{error.message}</p>}
            {data && (
                <div className="user-card">
                    <img src={data.avatar_url} alt="{data.name" className="avatar"/>
                    <h2>{data.name || data.login}</h2>
                    {data.bio &&
                        <p className="bio">
                            {data.bio}
                        </p>
                    }
                    {data.html_url &&
                        <a href={data.html_url} className="profile-btn" target="_blank" rel="noreferrer noopener">
                            <FaGithubAlt />
                            View GitHub Profile
                        </a>
                    }
                </div>
            )}
        </>
    )
}

export default UserSearch;