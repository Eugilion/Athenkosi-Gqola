# Project 5: Windows System Administration Lab

> **Portfolio practice project:** This is a guided learning lab for a personal or authorised Windows computer. It is not evidence of paid IT employment. Perform only tasks you are authorised to perform. Do not change settings on a work, school or shared device without permission.

## 1. Project Overview

**Objective:** Develop and document foundational Windows system administration skills relevant to entry-level IT support.

**Environment:** A Windows 10 or Windows 11 computer that you own or are authorised to use.

**Scope:**
- Identify Windows system specifications.
- Inspect local user accounts and account types.
- Understand local groups and least privilege.
- Review file and folder permissions.
- Use Task Manager and Services for observation.
- Run basic PowerShell commands.
- Record findings and explain the purpose of each task.

## 2. Learning Outcomes

By completing this lab, you should be able to:

1. Find the Windows edition, version and device specifications.
2. Explain the difference between a standard user and an administrator.
3. Identify local accounts and groups using approved Windows tools.
4. Explain how NTFS permissions affect access to files and folders.
5. Identify running applications and processes in Task Manager.
6. Explain what Windows services do and why changes require care.
7. Run basic read-only PowerShell commands and interpret their output.
8. Document observations clearly without exposing personal information.

## 3. Lab Safety and Preparation

- Use a device you own or have explicit permission to inspect.
- Do not attempt to bypass sign-in, access controls or administrator restrictions.
- Do not create, disable or modify accounts on a shared or managed computer.
- Do not change permissions on system folders.
- Do not stop services or processes as part of this introductory lab.
- Do not publish usernames, device serial numbers, product keys, IP addresses, organisation names or other private information.
- If a step requests administrator access and you do not have it, record that limitation. Do not try to work around it.

## 4. Exercise 1: Identify System Information

**Purpose:** Learn how to identify the operating system and basic hardware information.

1. Open **Settings**.
2. Select **System**.
3. Select **About**.
4. Review Windows edition, version, processor and installed RAM.
5. Record only general specifications in your lab notes. Omit device identifiers.

**Evidence to record:**

| Item | Your observation |
|---|---|
| Windows edition | To be completed |
| Windows version | To be completed |
| Processor family | To be completed |
| Installed RAM | To be completed |
| System type (32-bit/64-bit) | To be completed |

**Reflection:** Why should a technician confirm the operating system version before choosing troubleshooting instructions?

## 5. Exercise 2: Understand User Accounts

**Purpose:** Understand the difference between standard and administrator accounts.

1. Open **Settings**.
2. Select **Accounts**.
3. Review the account information available to you.
4. Identify whether your current account is a standard user or administrator, if Windows displays this information.
5. Do not change account types or create additional accounts for this exercise.

**Key concepts:**

- **Standard user:** Intended for everyday tasks with limited system-level permissions.
- **Administrator:** Has elevated permissions to make system-wide changes.
- **Least privilege:** Users should receive only the permissions needed for their responsibilities.

**Reflection:** Why should everyday work normally be performed without unnecessary administrator privileges?

## 6. Exercise 3: Understand Local Groups

**Purpose:** Learn that Windows groups can be used to assign permissions to collections of accounts.

Conceptual review:

- Local groups help administrators manage permissions consistently.
- Membership in a privileged group can grant significant system access.
- Group membership should follow documented approval and least-privilege rules.

On a device you are authorised to inspect, use the available Windows account-management interface to observe group information only. If the interface is unavailable or restricted, record that limitation rather than attempting to gain access.

**Reflection:** Why is reviewing group membership important when investigating an access-permission issue?

## 7. Exercise 4: Understand File and Folder Permissions

**Purpose:** Learn how Windows controls access to files and folders.

1. Create a practice folder in a location you control, such as your own Documents folder.
2. Right-click the practice folder and open **Properties**.
3. Review the **Security** tab if available.
4. Observe the listed users or groups and their permission entries.
5. Do not change permissions during this introductory exercise.
6. Remove the practice folder only when you are certain it contains no files you need.

**Key concepts:**

- **Read:** View file or folder contents.
- **Write:** Create or modify content.
- **Modify:** Read, write and change content, including deletion where permitted.
- **Full control:** Includes changing permissions and other administrative actions.

Actual access can depend on multiple permission entries and inheritance. Do not assume one displayed entry tells the entire story.

**Reflection:** How could incorrect folder permissions prevent an authorised user from doing their work?

## 8. Exercise 5: Inspect Task Manager

**Purpose:** Understand how Windows displays applications, processes and resource usage.

1. Open Task Manager using **Ctrl + Shift + Esc**.
2. Review the **Processes** tab.
3. Observe application names and CPU, memory and disk usage.
4. Review the **Performance** tab for a high-level view of system resources.
5. Do not end tasks or change startup settings during this exercise.

**Record:**

| Observation | Your notes |
|---|---|
| Applications currently open | To be completed |
| General CPU activity | To be completed |
| General memory activity | To be completed |
| One thing learned | To be completed |

**Reflection:** How can Task Manager help investigate a report that a computer is running slowly?

## 9. Exercise 6: Understand Windows Services

**Purpose:** Learn what background services are and why they matter.

1. Search Windows for **Services**.
2. Open the Services management console if your account permits it.
3. Review service names and descriptions.
4. Observe status and startup type.
5. Do not stop, start, disable or modify services.

A service may support networking, printing, security, updates or other operating-system functions. Changing services without understanding dependencies can disrupt a computer.

**Reflection:** Why should a technician investigate a service before changing its startup type?

## 10. Exercise 7: Basic PowerShell Observation

**Purpose:** Become familiar with PowerShell and simple read-only commands.

Open PowerShell normally, without requesting administrator privileges, and run these commands individually:

```powershell
Get-Date
$env:COMPUTERNAME
Get-CimInstance Win32_OperatingSystem |
    Select-Object Caption, Version, OSArchitecture
Get-Process |
    Select-Object -First 10 ProcessName, Id
```

These commands display the date, local computer name, operating-system information and a sample of running processes. Do not publish the actual computer name or other identifying output.

**Reflection:** How can command-line tools help a technician collect system information efficiently?

## 11. Evidence and Results

Complete the exercises on your own authorised device and record your observations. Suitable evidence may include:

- A screenshot of the Windows About page with identifiers hidden.
- A screenshot of Task Manager with personal information excluded.
- A screenshot of PowerShell output with the computer name and other identifying details redacted.
- Your written reflections and explanations.

Do not upload screenshots containing account names, email addresses, serial numbers, product keys, private files or organisation information.

## 12. Completion Checklist

- [ ] Identified Windows edition and version.
- [ ] Explained standard-user and administrator roles.
- [ ] Explained the purpose of local groups.
- [ ] Reviewed permissions on a practice folder.
- [ ] Inspected Task Manager without ending processes.
- [ ] Reviewed Windows services without changing them.
- [ ] Ran the read-only PowerShell commands.
- [ ] Recorded observations and reflections.
- [ ] Checked evidence for personal or confidential information.

## 13. Project Summary

This lab introduces foundational Windows administration concepts through observation and safe practice. Completion should be based on performing the exercises and being able to explain the results, not merely reading the guide.

**Status:** Lab guide published. Practical exercises and evidence are pending completion.

**Next step after completing this lab:** Create a separate evidence record with your own observations, redacted screenshots where appropriate, and answers to the reflection questions.
