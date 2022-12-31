import React from "react";
import ReactDOM from "react-dom";
import { Web3ReactProvider } from "@web3-react/core";
import { Web3Provider } from "@ethersproject/providers";
import { ChakraProvider } from '@chakra-ui/react';
import App from './App.js';

const getLibrary = (provider) => {
  return new Web3Provider(provider);
};

ReactDOM.render(
  <ChakraProvider>
    <Web3ReactProvider getLibrary={getLibrary}>
      <App />
    </Web3ReactProvider>
  </ChakraProvider>,
  document.getElementById("root")
);