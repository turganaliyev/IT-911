type Post = {
    id: number;
    title: string;
    description: string;
};
type Props = {
    post: Post;
};
export const PostCard: React.FC<Props> = ({ post }) => {
    const time = new Date().getDay();

    return (
        <div key={post.id} className="flex flex-col gap-5 rounded-[10px] bg-[#112131] p-8 text-left border border-transparent  hover:border-[#3A536B] transition-all duration-300 md:w-[416px] md:">
            <div className="flex justify-between">
                <h3 className="font-bold text-[20px] leading-[160%] text-[#e7edf4] w-[200px]">
                    {post.title}
                </h3>
                <p>Há {time} dia</p>
            </div>
            <p className="w-[357px]">{post.description}
            </p>
        </div>
    )
}