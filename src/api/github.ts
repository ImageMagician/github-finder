export const fetchGithubUser = async (username:string) => {
    const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/users/${username}`);
    if (!res.ok) throw new Error('Unable to fetch users');

    return await res.json();
}

export const searchGithubUser = async (query:string) => {
    const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/search/users?q=${query}`);
    if (!res.ok) throw new Error('Unable to search users');

    const data = await res.json();

    return data.items;
}

// Check if following any user on GitHub
export const checkIfFollowingUser = async(username:string) => {
    const res = await fetch(
        `${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`,
        {
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
                Accept: "application/vnd.github+json",
            }
        }
    )

    if (res.status === 204) {
        return true; // Following
    }
    else if (res.status === 404) {
        return false; // Not following
    }
    else {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData || 'Failed to fetch follow status.');
    }
        
}

// Follow use on GitHub
export const followGitHubUser = async (username:string) => {
    const res = await fetch(
        `${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`,
        {
            method: 'PUT',
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
                Accept: "application/vnd.github+json",
                'Content-Type': "application/json",
            }
        }
    );

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData || 'Failed to follow user.');
    }

    return true;
}

// Unfollow use on GitHub
export const unfollowGitHubUser = async (username:string) => {
    const res = await fetch(
        `${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`,
        {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
                Accept: "application/vnd.github+json",
                'Content-Type': "application/json",
            }
        }
    );

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData || 'Failed to unfollow user.');
    }

    return true;
}