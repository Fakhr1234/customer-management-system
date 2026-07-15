import React from "react";
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import Stockpeid from "./Stockpeid";
import App from "./Apps"
import Notfound from './Notfound'
const Router = () => {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path='/' component={Stockpeid} />
        <Route path='/store/:stored' component={App}></Route>
        <Route  component={Notfound}></Route>

      </Switch>
    </BrowserRouter>
  );
};

export default Router;