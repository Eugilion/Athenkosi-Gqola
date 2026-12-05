# Basic Network Troubleshooting

## Purpose

A safe first-line checklist for common connectivity problems.

## 1. Establish the scope

Ask:
- Is the issue affecting one device or several?
- Is the connection wired or wireless?
- Can the user reach any approved internal or external service?
- When did the issue begin?

This helps distinguish a local device issue from a wider network outage.

## 2. Check the basics

1. Confirm Wi-Fi is enabled, or check that the network cable is securely connected.
2. Confirm the device is connected to the expected network.
3. Check whether other authorized devices are affected.
4. Look for a service outage notice from the organization or internet provider.
5. If permitted, disconnect and reconnect to the approved network.
6. Restart the device only when appropriate and after saving work.

## 3. Use basic Windows diagnostics

Open Command Prompt on an authorized Windows device.

Check network configuration:

```text
ipconfig
```

Review whether the device has an IP address, default gateway, and DNS information.

Test basic reachability to the local gateway:

```text
ping <default-gateway-address>
```

Test name resolution for a known, approved hostname:

```text
nslookup example.com
```

Replace placeholders with values appropriate to the authorized environment. A failed ping alone does not prove that a network is down; some systems block ping traffic.

## 4. Record and escalate

Document:
- Device identifier
- Connection type
- Network name where appropriate
- Whether other devices are affected
- Diagnostic commands used and their output
- Approximate time the issue began
- Any outage notice or error message

Escalate suspected infrastructure faults, repeated disconnections, security warnings, or issues affecting multiple users.

## Security precautions

- Do not attempt to access networks without permission.
- Do not scan devices or ports unless explicitly authorized.
- Do not share Wi-Fi passwords or network secrets in tickets or public repositories.
- Use fictional values in portfolio demonstrations.
