import axios from "axios";
import { useEffect, useState } from "react";

function ApiDemo() {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    axios.get("https://dummy-json.mock.beeceptor.com/posts")
      .then(res => {
        setPosts(res.data);
      })
      .catch(err => {
        console.log(err);
      });

  }, []);

  return (

    <div className="container">

      <h2>API Department Data</h2>

      <table border="1">

        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Body</th>
            <th>Link</th>
            <th>Comment Count</th>
          </tr>
        </thead>

        <tbody>

          {posts.map((post) => (

            <tr key={post.id}>

              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.body}</td>

              <td>
                <a href={post.link} target="_blank">
                  View
                </a>
              </td>

              <td>{post.comment_count}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default ApiDemo;