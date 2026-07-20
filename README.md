# 🌱 EcoAction — Environmental Volunteering Platform

**EcoAction** is a cross-platform mobile and web application built with **React Native, Expo and TypeScript**, designed to connect citizens with environmental volunteering opportunities.

The platform allows users to discover environmental missions, search and filter opportunities, join activities and manage their participation through a modern and accessible interface.

## ✨ Key Features

### 🔐 Authentication

- User sign in
- User registration
- Local user session storage

### 🌍 Mission Discovery

- Browse available environmental missions
- Filter missions by category
- Search missions by keyword
- View detailed mission information
- Check remaining participant availability

### ✅ Participation Management

- Join an environmental mission
- Cancel participation
- View joined missions through **My Missions**
- Track volunteering activities

### 👤 User Profile

- View personal information
- Display user name and email
- Track the number of completed environmental actions

## 🛠️ Tech Stack

- **React Native**
- **Expo**
- **Expo Router**
- **TypeScript** — Strict Mode
- **TanStack Query / React Query**
- **JSON Server** — Mock REST API
- **NativeWind / Tamagui**
- **AsyncStorage**
- **Web Storage**

## 🏗️ Architecture

EcoAction follows a modular architecture designed to separate application screens, reusable UI components, API services and data management.

**Expo Router** handles navigation across the application, while **TanStack Query** manages asynchronous data fetching, caching and server state.

Local persistence is handled using **AsyncStorage** on mobile and **Web Storage** for web environments.

## 🔄 Data Management

The application uses **TanStack Query** to manage API data and provide an efficient user experience through:

- Data fetching and synchronization
- Query caching
- Server state management
- Data invalidation after user actions

A **JSON Server REST API** is used as the backend environment for development and testing.

## 📱 Cross-Platform Experience

EcoAction is designed to provide a consistent experience across:

- 📱 Android
- 🍎 iOS
- 🌐 Web

The responsive interface adapts to different screen sizes while maintaining a consistent user experience.

## 🎯 Project Objective

The goal of EcoAction is to create an accessible digital platform that encourages citizens to participate in environmental initiatives.

The project also demonstrates the development of a modern cross-platform application using **React Native and Expo**, with structured navigation, server-state management, local persistence and REST API integration.

## 📸 Screenshots

<p align="center">
  <img src="docs/login.png" width="220" alt="EcoAction Login" />
  <img src="docs/missions.png" width="220" alt="EcoAction Missions" />
  <img src="docs/mission-details.png" width="220" alt="EcoAction Mission Details" />
  <img src="docs/my-missions.png" width="220" alt="EcoAction My Missions" />
</p>

## 👩‍💻 Author

**Meriem Bembli**  
Mobile Application & Full-Stack Developer
