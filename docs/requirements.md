# WargaHub Requirements

## Objective

WargaHub is a web application to help RT/RW administrators manage local neighborhood information, dues, activities, issue reports, and simple household records.

## MVP Scope

### 1. Authentication and Roles

Users can login based on role:
- SUPER_ADMIN
- RT_ADMIN
- RW_ADMIN
- TREASURER
- RESIDENT

### 2. Announcements

Admin can create, edit, publish, and archive announcements.

Residents can view published announcements.

### 3. Activities

Admin can create community activities such as:
- kerja bakti
- ronda
- posyandu
- rapat warga
- olahraga
- 17 Agustus event

Residents can view upcoming and past activities.

### 4. Dues and Cash Report

Treasurer can:
- create dues categories
- record payments
- record expenses
- upload payment proof
- view monthly summary
- export report later

Residents can:
- view their own dues status
- see public cash summary

Residents must not see other households' private payment details.

### 5. Household Data

Admin can manage simple household data:
- house number
- head of household name
- main WhatsApp number
- number of occupants
- occupancy status
- notes

### 6. Issue Reports

Residents can report neighborhood issues:
- broken street lamp
- clogged drainage
- trash problem
- road damage
- security concern
- flood concern
- other

Admin can update report status:
- submitted
- reviewed
- in progress
- resolved
- rejected

### 7. Letter Requests

Residents can submit letter requests:
- domicile letter
- SKCK introduction
- business letter
- moving letter
- other

Admin can update request status:
- submitted
- processing
- ready
- rejected

## Out of Scope for MVP

- NIK/KK storage
- KTP upload
- payment gateway
- WhatsApp API automation
- native mobile app
- complex RW hierarchy
- biometric or sensitive resident data