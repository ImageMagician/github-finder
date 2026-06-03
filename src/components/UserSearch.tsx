import { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import React from "react";
import { fetchGithubUser } from "../api/github.ts"
import UserCard from "../components/UserCard";
import { FaClock, FaUser } from "react-icons/fa"

const UserSearch = () => {
    const [userName, setUserName] = useState("");
    const [submittedUserName, setSubmittedUserName] = useState("");
    const [recentUsers, setRecentUsers] = useState<string[]>([]);

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['users', submittedUserName],
        queryFn: () => fetchGithubUser(submittedUserName),
        enabled: !!submittedUserName
    })

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const trimmed = userName.trim();
        if (!trimmed) return;

        setSubmittedUserName(trimmed);

        setRecentUsers((prev) => {
            const updated = [trimmed, ...prev.filter((user) => user !== trimmed)];
            return updated.slice(0, 5);
        })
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
                <UserCard user={data} />
            )}

            { recentUsers.length > 0 &&
                <div className="recent-searches">
                    <div className="recent-header">
                        <FaClock />
                        <h3>Recent Searches</h3>
                    </div>
                    <ul>
                        { recentUsers.map(user => (
                            <li key={user}>
                                <button
                                    onClick={() => {
                                            setSubmittedUserName(user);
                                            setUserName(user);
                                        }
                                    }
                                >
                                    <FaUser className='user-icon' />
                                    {user}
                                </button>
                            </li>
                            ))
                        }
                    </ul>
                </div>
            }
        </>
    )
}

export default UserSearch;