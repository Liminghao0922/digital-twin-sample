/*
 * SPDX-FileCopyrightText: Copyright (c) 2024 NVIDIA CORPORATION & AFFILIATES. All rights reserved.
 * SPDX-License-Identifier: LicenseRef-NvidiaProprietary
 */

import React from 'react';
import { Navbar, Button, Container } from 'react-bootstrap';
import { AuthenticatedTemplate, UnauthenticatedTemplate, useMsal } from '@azure/msal-react';
import { loginRequest } from './authConfig';
import './NavigationBar.css';

export const NavigationBar: React.FC = () => {
  const { instance } = useMsal();

  const handleLoginRedirect = (): void => {
    instance.loginRedirect(loginRequest).catch((error) => console.log(error));
  };

  const handleLogoutRedirect = (): void => {
    instance.logoutRedirect().catch((error) => console.log(error));
  };

  return (
    <Navbar className="navbar-custom" bg="dark" variant="dark" expand="lg">
      <Container fluid>
        <Navbar.Brand href="/">
          <img src="/nvidia_logo.png" alt="NVIDIA" height="24" className="me-2" style={{filter: 'brightness(0) invert(1)'}} />
          Omniverse + PowerBI Viewer
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <AuthenticatedTemplate>
            <Button 
              variant="outline-light" 
              size="sm"
              onClick={handleLogoutRedirect}
            >
              Logout
            </Button>
          </AuthenticatedTemplate>
          <UnauthenticatedTemplate>
            <Button 
              variant="primary" 
              size="sm"
              onClick={handleLoginRedirect}
            >
              Login with Azure AD
            </Button>
          </UnauthenticatedTemplate>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
