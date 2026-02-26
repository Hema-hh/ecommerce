

import All from "../Pages/All";
import Fashion from "../Pages/Fashion";
import Groceries from "../Pages?Groceries";
import Beauty from "../Pages/Beauty";
import Electronics from "../Pages/Electronics";

const AppRoutes = () => {
  return (
    <Routes>
        <Route index element={<All />} />
        <Route path="Fashion" element={<Fashion />} />
        <Route path="Groceries" element={<Groceries />} />
        <Route path="Beauty" element={<Beauty />} />
        <Route path="Electronics" element={<Electronics />} />
    </Routes>
  );
};

export default AppRoutes;