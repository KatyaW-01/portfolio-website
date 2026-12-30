import NavBar from "./NavBar";
import Footer from "./Footer";
import { Link } from "react-router-dom";

function ArticleModal() {
  return (
    <div text-center sm:text-left >
      <Link href="https://medium.com/@katya.weicht/react-component-types-functional-vs-class-components-31243661b3f7">
        <div className="text-center sm:text-left">
          <h3>React Component Types: Functional vs Class Components </h3>
          <h2>Key differences every React learner should know</h2>
        </div>
      </Link>
    </div>
  )
}

export default ArticleModal