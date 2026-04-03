import { useContext } from "react"
import { AppContext } from "../Context/AppContext"


const Pagination = () => {

  const { page, totalPages, handlePageChange } = useContext(AppContext);


  return (
    <div className="w-full flex justify-center items-center border-y-2 fixed bottom-0 bg-white">
      <div className="flex justify-between max-w-[620px] w-11/12 py-2">
        <div className="flex gap-x-4 ">
          {page > 1 &&
            <button className="rounded-md border px-4 py-1"
              onClick={() => handlePageChange(page - 1)}>
              Previous
            </button>
          }

          {page < totalPages &&
            <button className="rounded-md border px-4 py-1"
              onClick={() => handlePageChange(page + 1)}>
              Next
            </button>
          }
        </div>



        <p className="font-bold text-sm">
          Page {page} of {totalPages}
        </p>
      </div>
    </div>
  )
}

export default Pagination