import { BrowserRouter,Routes,Route } from "react-router-dom";

import Navbar from "./exam/Navbar";
import Home from "./exam/Home";
import Registration from "./exam/Registration";
import Users from "./exam/Users";
import ApiDemo from "./exam/ApiDemo";
import NotFound from "./exam/NotFound";

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home />} />
<Route path="/registration" element={<Registration />} />
<Route path="/users" element={<Users />} />
<Route path="/api" element={<ApiDemo />} />
<Route path="/notfound" element={<NotFound />} />
<Route path="*" element={<NotFound />} />
</Routes>

</BrowserRouter>

)

}

export default App