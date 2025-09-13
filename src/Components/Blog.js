import { useEffect, useReducer, useRef, useState } from "react";
import { db } from "../config/db.config";
import { collection, addDoc,  onSnapshot, deleteDoc, doc } from "firebase/firestore";

console.log(db);

function blogReducer(state, action) {
  switch (action.type) {
    case "REMOVE":
      return state.filter((blog, index) => index !== action.index);
    case "SET":
      return action.blogs;
    default:
      return state;
  }
}
export default function Blog() {
  let count = 5;
  const titleRef = useRef(null);
  const [formData, setFormData] = useState({ title: "", content: "" });
  // const [blogs, setBlogs] = useState([]);
  //useReducer to this
  const [blogs, dispatch] = useReducer(blogReducer, []);
  useEffect(() => {
    titleRef.current.focus();
  }, []);
  useEffect(() => {
    if (blogs.length) {
      document.title = blogs[0].title;
    }
  }, [blogs]);

  useEffect(() => {
  const unsub  = onSnapshot(collection(db,"blogs"),(snapShot)=>{
      const blogs = snapShot.docs.map((blog) => ({
          id: blog.id,
          ...blog.data(),
        }))
      dispatch({ type: "SET", blogs });

  })
      return () => unsub();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
         await addDoc(collection(db, "blogs"), {
      title: formData.title,
      content: formData.content,
    });
    setFormData({ title: "", content: "" });
    titleRef.current.focus();
  }
  const handleRemoveButton = async(id) => {
  await deleteDoc(doc(db, "blogs", id));
  };

  return (
    <>
      <h1>Write a Blog!</h1>
      <div className="section">
        <form onSubmit={handleSubmit}>
          <Row label="Title">
            <input
              className="input"
              placeholder="Enter the Title of the Blog here.."
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  title: e.target.value,
                  content: formData.content,
                })
              }
              ref={titleRef}
            />
          </Row>
          <Row label="Content">
            <textarea
              className="input content"
              placeholder="Content of the Blog goes here.."
              value={formData.content}
              required
              onChange={(e) =>
                setFormData({ title: formData.title, content: e.target.value })
              }
            />
          </Row>
          <button className="btn">ADD</button>
        </form>
      </div>

      <hr />
      <h2> Blogs </h2>
      {blogs.map((blog) => (
        <div className="blog" key={blog.id}>
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>
          <div className="blog-btn">
            <button
              className="btn remove"
              onClick={() => handleRemoveButton(blog.id)}
            >
              remove
            </button>
          </div>
        </div>
      ))}
    </>
  );
}
function Row(props) {
  const { label } = props;
  return (
    <>
      <label>
        {label}
        <br />
      </label>
      {props.children}
      <hr />
    </>
  );
}
