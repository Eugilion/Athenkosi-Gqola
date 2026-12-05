# IT Support Incident Report: Slow Windows Computer

> **Simulation notice:** This is a fictional help desk exercise created for learning and portfolio demonstration. The user, department, device, ticket, measurements, scan findings, and resolution are invented. No real customer or employer information is included.

**Prepared by:** Athenkosi Gqola  
**Portfolio area:** IT Support  
**Ticket reference:** INC-0001  
**Date logged and closed:** 5 December 2026

## 1. Ticket details

| Field | Detail |
|---|---|
| Ticket ID | INC-0001 (fictional) |
| Date and time logged | 5 December 2026, 09:15 |
| Prepared by | Athenkosi Gqola — portfolio exercise |
| User | Sample User (fictional) |
| Department | Finance (fictional) |
| Contact details | Omitted; not required for this public example |
| Device | Dell Latitude 5420 (fictional example) |
| Device name | FIN-LT-014 (fictional) |
| Operating system | Windows 11 Pro, version 23H2 (scenario detail) |
| Category | Performance |
| Priority | Medium — user can work, but productivity is reduced |
| Status | Resolved in the simulated scenario |

## 2. Problem description

The user reports that the computer has been running slowly for approximately one week, with performance worsening over time. Applications take a long time to open, and the computer briefly becomes unresponsive when several applications are open. No Windows error messages were reported.

## 3. Questions asked and user answers

| Question | User's answer |
|---|---|
| When did the problem start? | About a week ago; it has been getting worse. |
| Has anything changed recently? | A PDF application was installed and a Windows update was received last week. |
| Is it slow all the time or only with certain programs? | Mostly at startup and when using Excel and Chrome. |
| Are there error messages? | No Windows error messages; unfamiliar browser pop-ups were reported. |
| Is it slow offline too? | Yes. Excel is also slow when offline. |
| Has the computer been restarted? | No; it had been put to sleep for approximately three weeks. |
| Is anyone else affected? | No. Colleagues using the same network are not reporting the issue. |

**Initial assessment:** The symptoms appear limited to this device rather than indicating a general network issue. Possible contributing factors include long uptime, high startup load, limited free storage, a pending update, a resource-intensive background service, or unwanted browser software. These are hypotheses to verify, not confirmed causes at this stage.

## 4. Initial checks and results

| Step | Check | Simulated finding |
|---:|---|---|
| 1 | Uptime and restart history | Uptime was 21 days; a restart was appropriate. |
| 2 | Task Manager — CPU | 85% usage at idle; a PDF application's background update service was the largest observed contributor. |
| 3 | Task Manager — memory | 91% of 8 GB was in use. |
| 4 | Task Manager — disk | 100% active time during startup. |
| 5 | Startup applications | 14 applications were enabled; 9 were identified as non-essential for this user's normal workflow. |
| 6 | C: drive free space | 7% free space. |
| 7 | Windows Update | An update was pending a restart. |
| 8 | Windows Security scan | One unwanted browser-related program was detected and quarantined. |
| 9 | Device Manager | No device errors were displayed. |
| 10 | Storage health check | No errors were reported by the check used in this simulated scenario. |
| 11 | Network comparison | Other devices on the same network performed normally. |

## 5. Actions taken

The following actions are presented as a simulated, authorised support workflow. In a real support environment, obtain the user's approval and follow the organisation's change-management and software policies.

1. Asked the user to save open work, then restarted the computer.
2. Investigated the high-CPU background service and confirmed it was associated with the recently installed PDF application. The application was repaired/reinstalled using its official vendor source.
3. Reviewed startup applications with the user and disabled nine non-essential items. Required security and business applications were left enabled.
4. Used Windows storage tools to remove selected temporary files. Old downloads were reviewed with the user before deletion.
5. Quarantined the unwanted program detected by Windows Security. Reviewed browser extensions with the user and removed only extensions the user confirmed were unwanted.
6. Installed the pending Windows update and restarted the computer.
7. Ran a follow-up security scan, which reported no further detections.

## 6. Result and verification

| Measure | Before | After |
|---|---:|---:|
| Startup time | Approximately 6 minutes | Approximately 1 minute 30 seconds |
| CPU usage at idle | 85% | 6% |
| Memory usage | 91% | 54% |
| C: drive free space | 7% | 31% |

The user opened Excel and Chrome together and confirmed that performance was back to an acceptable level in this simulated scenario.

**Verification method:** Compared the same basic performance indicators before and after the changes, then confirmed normal use of the applications reported in the original complaint.

## 7. Root-cause assessment

The simulated evidence suggests that the slowdown resulted from several contributing factors:

- High resource use from a background service associated with the recently installed PDF application.
- A large number of non-essential startup applications.
- Low available storage space.
- An unwanted browser-related program detected by the security scan.
- A pending Windows update and an extended period without a restart.

The long uptime was a contributing condition to investigate, but it should not be treated as a proven root cause by itself.

## 8. Recommendations to the user

- Restart the computer when required by updates and periodically in line with the organisation's IT guidance.
- Install applications only from approved or official sources.
- Ask IT before installing software on a managed work device.
- Review Downloads and other storage locations regularly, deleting files only when they are no longer needed.
- Monitor memory usage. Consider a RAM upgrade only if repeated measurements show that the device's workload regularly exceeds available memory and the device supports an upgrade.

## 9. Closure

| Field | Detail |
|---|---|
| Resolution | Issue resolved in the simulated first-line support session |
| User confirmation | User confirmed the issue was resolved |
| Time spent | 55 minutes (simulated) |
| Follow-up | Recheck with the user after three days |
| Escalation | Not required in this scenario |
| Date closed | 5 December 2026 |

## 10. Lessons learned

- Ask when the device was last restarted, but do not assume uptime is the only cause of poor performance.
- Use Task Manager and other diagnostic evidence to identify resource-intensive processes before making changes.
- Obtain user approval before disabling applications or deleting files.
- Use approved software sources and security tools.
- Record comparable before-and-after measurements to demonstrate whether the issue was resolved.
- Keep incident records factual, privacy-conscious, and free of passwords, personal contact details, and other sensitive information.

---

**Prepared by Athenkosi Gqola | IT Support Practice Portfolio**

This is a simulated learning exercise and does not represent paid IT support employment or a real customer incident.
