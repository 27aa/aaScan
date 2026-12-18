# Scan report of https://google.com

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

### mixed content
|||
|---|---|
|Severity|medium|
|Risk|Resources loaded over http:// on an https page can be intercepted or modified (MITM)|
|Category|Content|
|Recommendation|Load all resources over https|

## Open ports

### Port 80 (http) open
|||
|---|---|
|Severity|info|
|Risk|Exposed service, increases attack surface and can be targeted (exploitation, brute-force)|
|Category|Open Ports|
|Recommendation|Close the port if unused, restrict access by firewall, keep the service up to date|

### Port 443 (https) open
|||
|---|---|
|Severity|info|
|Risk|Exposed service, increases attack surface and can be targeted (exploitation, brute-force)|
|Category|Open Ports|
|Recommendation|Close the port if unused, restrict access by firewall, keep the service up to date|

## CVE

Aucun findings

