# Scan report of http://scanme.nmap.org

## Security Headers

### content-security-policy
|||
|---|---|
|Severity|high|
|Risk|XSS, Clickjacking|
|Category|Security Headers|
|Recommendation|default-src 'self'|

### strict-transport-security
|||
|---|---|
|Severity|high|
|Risk|Downgrade attacks, MITM|
|Category|Security Headers|
|Recommendation|max-age=63072000; includeSubDomains; preload|

### x-frame-options
|||
|---|---|
|Severity|medium|
|Risk|Clickjacking|
|Category|Security Headers|
|Recommendation|DENY|

### x-content-type-options
|||
|---|---|
|Severity|medium|
|Risk|XSS, MIME confusion|
|Category|Security Headers|
|Recommendation|nosniff|

### referrer-policy
|||
|---|---|
|Severity|medium|
|Risk|Leaks sensitive urls/data to third party sites|
|Category|Security Headers|
|Recommendation|strict-origin-when-cross-origin|

### permissions-policy
|||
|---|---|
|Severity|medium|
|Risk|Unauthorized access to sensitive devices/features (cam, mic, location)|
|Category|Security Headers|
|Recommendation|geolocation=(), microphone=(), camera=()|

## Content

Aucun findings

## Open ports

### Port 22 (ssh) open
|||
|---|---|
|Severity|info|
|Risk|Exposed service, increases attack surface and can be targeted (exploitation, brute-force)|
|Category|Open Ports|
|Recommendation|Close the port if unused, restrict access by firewall, keep the service up to date|

### Port 80 (http) open
|||
|---|---|
|Severity|info|
|Risk|Exposed service, increases attack surface and can be targeted (exploitation, brute-force)|
|Category|Open Ports|
|Recommendation|Close the port if unused, restrict access by firewall, keep the service up to date|

### Port 9929 (nping-echo) open
|||
|---|---|
|Severity|info|
|Risk|Exposed service, increases attack surface and can be targeted (exploitation, brute-force)|
|Category|Open Ports|
|Recommendation|Close the port if unused, restrict access by firewall, keep the service up to date|

## CVE

### CVE ID : 'CVE-2021-44224'
|||
|---|---|
|Severity|high|
|Risk|A crafted URI sent to httpd configured as a forward proxy (ProxyRequests on) can cause a crash (NULL pointer dereference) or, for configurations mixing forward and reverse proxy declarations, can allow for requests to be directed to a declared Unix Domain Socket endpoint (Server Side Request Forgery). This issue affects Apache HTTP Server 2.4.7 up to 2.4.51 (included).|
|Category|CVE|
|Recommendation|Update Apache httpd for the latest version|

