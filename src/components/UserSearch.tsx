import { useState } from 'react';
import { useQuery } from "@tanstack/react-query"
import React from "react";
import { fetchGithubUser } from "../api/github.ts"
import UserCard from "../components/UserCard";

const UserSearch = () => {
    const [userName, setUserName] = useState("");
    const [submittedUserName, setSubmittedUserName] = useState("");

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['users', submittedUserName],
        queryFn: () => fetchGithubUser(submittedUserName),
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
                <UserCard user={data} />
            )}
        </>
    )
}

export default UserSearch;