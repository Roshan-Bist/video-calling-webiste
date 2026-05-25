import { useEffect } from "react";
import socketIO from "socket.io-client";

import React from "react";
import MainPage from "./Components/CommonPageComponents/MainPage/mainPage"
import ToggleState from "./Components/IndvPageComponents/AdminComponents/Secondary Components/CommonComponents/Contexts/ToggleContext/toggleState";
import OInfoState from "./Components/IndvPageComponents/OrganizerComponents/Secondary Components/CommonComponents/Contexts/organizerInfo/infoState";
import AInfoState from "./Components/IndvPageComponents/AdminComponents/Secondary Components/CommonComponents/Contexts/adminInfo/infoState"

import { QueryClientProvider, QueryClient } from 'react-query';
import { BrowserRouter } from 'react-router-dom';

const queryClient = new QueryClient(
  {
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        refetchOnmount: false,
        refetchOnReconnect: false,
        retry: false
      },
    },
  }
);


const App = () => {

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ToggleState>
          <OInfoState>
            <AInfoState>
              <MainPage />
            </AInfoState>
          </OInfoState>
        </ToggleState>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App;