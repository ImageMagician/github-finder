import { useState, useEffect } from 'react';
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { fetchGithubUser, searchGithubUser } from "../api/github.ts";
import UserCard from "../components/UserCard";
import RecentSearches from "../components/RecentSearches";
import { useDebounce } from 'use-debounce';
import SuggestionDropDown from "../components/SuggestionDropDown";

const UserSearch = () => {
    const [userName, setUserName] = useState("");
    const [submittedUserName, setSubmittedUserName] = useState("");
    const [recentUsers, setRecentUsers] = useState<string[]>(() => {
        const stored = localStorage.getItem('recentUsers');
        return stored ? JSON.parse(stored) : [];
    });
    const [debounceUsername] = useDebounce(userName, 300);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Query to fetch specific user
    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ['users', submittedUserName],
        queryFn: () => fetchGithubUser(submittedUserName),
        enabled: !!submittedUserName
    })

    // Query to fetch suggestions for user search
    const { data:suggestions } = useQuery({
        queryKey: ['github-user-suggestions', debounceUsername],
        queryFn: () => searchGithubUser(debounceUsername),
        enabled: debounceUsername.length > 1,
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
                <div className="dropdown-wrapper">
                    <input type="text"
                           placeholder="Enter GitHub Username..."
                           value={userName}
                           onChange={(e) => {
                                   const val = e.target.value;
                                   setUserName(val);
                                   setShowSuggestions(val.trim().length > 1)
                                }
                           }
                    />
                    { showSuggestions && suggestions?.length > 0 && (
                        <SuggestionDropDown suggestions={suggestions}
                                            show={showSuggestions}
                                            onSelect={ (selected) => {
                                                    setUserName('');
                                                    setShowSuggestions(false);

                                                    if (submittedUserName !== selected) {
                                                        setSubmittedUserName(selected);
                                                    }
                                                    else {
                                                        refetch();
                                                    }

                                                    setRecentUsers((prev) => {
                                                        const updated = [selected, ...prev.filter((user) => user !== selected)];
                                                        return updated.slice(0, 5);
                                                    })
                                                }
                                            }

                        />
                    )}
                </div>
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