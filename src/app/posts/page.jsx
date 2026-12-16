import Link from "next/link";

const getPosts = async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!res.ok) {
      throw new Error("Failed to fetch Posts");
    }

    return await res.json();
  } catch (err) {
    console.error(err);
    throw new Error("Failed to Fetch Posts");
  }
};

const Posts = async () => {

    // const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    // const posts = await res.json();
    const posts = await getPosts();

    return (
        <div>
            <h1 className="text-3xl text-center font-bold underline ">This is All the Posts</h1>
            <div className="grid grid-cols-3 gap-3 mt-3 p-3">
                {
                    posts.map(post => <div className="p-2 border" key={post.id}>
                        <p>UserId: {post.userId}</p>
                        <p>id: {post.id}</p>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <button className="btn btn-primary"><Link href={`/posts/${post.id}`}>Details</Link></button>
                    </div>)
                }
                {/* <div>
                    <p>UserId: 1</p>
                    <p>id: 1</p>
                    <h3>sunt aut facere repellat provident occaecati excepturi optio reprehenderit</h3>
                    <p> quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto </p>
                </div> */}
            </div>
        </div>
    );
};

export default Posts; 