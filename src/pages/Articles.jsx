import NavBar from "../components/NavBar"
import Footer from "../components/Footer"
import ArticleModal from "../components/ArticleModal"


function Articles() {
  return (
    <div>
      <NavBar/>
      <div className="m-[20px]">
        <ArticleModal />
      </div> 
      <Footer />
    </div>
  )
}

export default Articles