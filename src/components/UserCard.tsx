import { useQuery, useMutation } from "@tanstack/react-query";
import { FaGithubAlt, FaUserMinus, FaUserPlus } from "react-icons/fa";
import type { GithubUser } from "../types";
import { checkIfFollowingUser, followGitHubUser, unfollowGitHubUser } from "../api/github.ts";
import { toast } from 'sonner';

const UserCard = ({ user }: { user: GithubUser }) => {
    // Query to check if user is following
    const { data:isFollowing, refetch } = useQuery(
        {
            queryKey: ['follow-status', user.login],
            queryFn: () => checkIfFollowingUser(user.login),
            enabled: !!user.login
        }
    );

    // Mutation to follow user
    const followMutation = useMutation({
        mutationFn: () => followGitHubUser(user.login),
        onSuccess: () => {
            toast.success(`Following user ${user.login}`);
            refetch();
        },
        onError: (err) => {
            toast.error(err.message)
        }
    });

    const unfollowMutation = useMutation({
        mutationFn: () => unfollowGitHubUser(user.login),
        onSuccess: () => {
            toast.success(`Unfollowing user ${user.login}`);
            refetch();
        },
        onError: (err) => {
            toast.error(err.message)
        }
    })

    const handleFollow =  () => {
        if (isFollowing) {
            unfollowMutation.mutate();
        }
        else {
            followMutation.mutate();
        }
    }

    return (
        <div className="user-card">
            <img src={user.avatar_url} alt="{user.name" className="avatar"/>
            <h2>{user.name || user.login}</h2>
            {user.bio &&
                <p className="bio">
                    {user.bio}
                </p>
            }
            <div className="user-card-buttons">
                <button
                    disabled={ followMutation.isPending || unfollowMutation.isPending }
                    onClick={ handleFollow }
                    className={ `follow-btn ${ isFollowing ? 'following' : '' }` }>
                    {
                        isFollowing
                            ? (
                                <>
                                    <FaUserMinus className="follow-icon" />
                                    Unfollow User
                                </>
                            )
                            : (
                                <>
                                    <FaUserPlus className="follow-icon" />
                                    Follow User
                                </>
                            )
                    }
                </button>
                {user.html_url &&
                    <a href={user.html_url} className="profile-btn" target="_blank" rel="noreferrer noopener">
                        <FaGithubAlt />
                        View GitHub Profile
                    </a>
                }
            </div>
        </div>
    )
}

export default UserCard;