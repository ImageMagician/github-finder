import { useState, useEffect } from 'react';
import { useQuery } from "@tanstack/react-query"
import React from "react";
import { fetchGithubUser } from "../api/github.ts"
import UserCard from "../components/UserCard";
import RecentSearches from "../components/RecentSearches";

const UserSearch = () => {
    const [userName, setUserName] = useState("");
    const [submittedUserName, setSubmittedUserName] = useState("");
    const [recentUsers, setRecentUsers] = useState<string[]>(() => {
        const stored = localStorage.getItem('recentUsers');
        return stored ? JSON.parse(stored) : [];
    });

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
        setUserName('');

        setRecentUsers((prev) => {
            const updated = [trimmed, ...prev.filter((user) => user !== trimmed)];
            return updated.slice(0, 5);
        })
    }

    useEffect( () => {
        localStorage.setItem('recentUsers', JSON.stringify(recentUsers));
    }, [recentUsers])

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
                <RecentSearches users={ recentUsers }
                                onSelect={ (username) => {
                                        setUserName('');
                                        setSubmittedUserName(username);
                                    }
                                }
                />
            }
        </>
    )
}

export default UserSearch;