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