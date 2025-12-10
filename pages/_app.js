import "@/styles/globals.css";
import Layout from "@/components/Layout";
import Loader from "@/components/loader";
import { useEffect, useState, createContext } from "react";
import Swal from "sweetalert2";

export const userContext = createContext();

export default function App({ Component, pageProps }) {
  const [user, setUser] = useState({});
  const [open, setOpen] = useState(false);
  const [data, setData] = useState();
  const [toast, setToast] = useState({
    type: "",
    message: "",
  });

  useEffect(() => {
    setOpen(open);
  }, [open]);

  useEffect(() => {
    setToast(toast);
    if (!!toast.message) {
      setTimeout(() => {
        setToast({ type: "", message: "" });
      }, 5000);
    }
  }, [toast]);

  const displayToast = () => {
    Swal.fire({
      position: "center",
      icon: toast.type,
      title: toast.message,
      showConfirmButton: true,
    });
    setToast({
      type: "",
      message: "",
    });
  };

  return (
    <div>
    <userContext.Provider value={[user, setUser]}>
    {/* <Context.Provider value={[initial, setInitial]}> */}
      {/* <cityContext.Provider value={[commonCity, setCommonCity]}> */}
        {/* <serviceContext.Provider value={[serviceDetails, setServiceDetails]}> */}
          <Layout loader={setOpen} toaster={setToast} constant={data}>
            {open && <Loader open={open} />}
            <div className="fixed right-5 bg-slate-50 top-28  shadow-xl rounded-lg min-w-max z-50 border-custom-orange border">
              {!!toast.message &&
                //<Toaster type={toast.type} message={toast.message} />
                displayToast()}
            </div>
            <Component
              {...pageProps}
              loader={setOpen}
              toaster={setToast}
              // language={initial}
              user={user}
            />
          </Layout>
        {/* </serviceContext.Provider> */}
      {/* </cityContext.Provider> */}
    {/* </Context.Provider> */}
  </userContext.Provider>
</div>
  )
  // <Component {...pageProps} />
  ;
}
