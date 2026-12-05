---
title: "Domain names and registrar"
date: 2014-06-18 00:23:00
slug: domain-names-and-registrar
categories:
  - Development
tags:
  - security
  - canada
  - web
  - journal
excerpt: "Notes on consolidating 100+ domains across 6 registrars into one, with a short list of Gandi, EasyDNS, and name.com compared."
---
<strong>Domain names and registrar</strong>

Currently I am using 6 different registrars for 100+ domains that I have registered over the years. All these different accounts on different registrars with different interfaces, make it annoying to update and keep track of everything, especially when I need to renew all my domains.

I'm in the process of <span style="color: #222222;">consolidating </span>all my domains and moving them to a single registrar.

<strong>Requirements</strong>
<ul>
    <li>Supports TLDs: .com, .ca.</li>
    <li>Less than $20 a year.</li>
    <li>Whois Privacy</li>
    <li>99.9% SLA uptime (Yearly: &lt; 8h 45m 57.0s of down time)</li>
</ul>
<strong>Nice to have </strong>(I<em>n order of importance</em>)
<ul>
    <li><strong>Non-US data storag</strong>e preferably Canadian - With all the revelations about the US NSA, NSL etc.. I would prefer not to do business with a US based company if I can help it. My preference for Canadian is only exists as it makes it easier to deal with them legally in case I have to.</li>
    <li><strong>Two factor authentication</strong> preferably using Google authenticator - Two factor authentication makes me feel better about storing all my domains in a single place. In theory it should make it harder for people to steal my domains in case I am targeted by an directed attack.</li>
    <li><strong>DNSSEC</strong> - Prevents DNS poisoning and adds more security</li>
    <li><strong>Supports .io domains</strong> and other exotic TLDs - I don't need them right now but I might in the future.</li>
    <li><strong>IPv6 Support</strong> - I don't need it now but it might be nice to support it in the future.</li>
    <li><strong>99.99% <span style="color: #414141;">SLA </span>uptime</strong> (Yearly: &lt;52m 35.7s of down time) - Not that it matters too much but I do like companies that can keep their servers up and running.</li>
</ul>
After researching and asking the <a href="http://vancouver.hackspace.ca/wp/">VHS mailing list</a> I came down to this short list of registrars. I am currently leaning towards Gandi.net
<ol>
    <li><a href="https://www.gandi.net/">Gandi.net</a>- <strong>Good</strong>: Supports exotic TLDs, DNSSEC, Two factor authentication, $15/yr, Non-US (French), 99.99 SLA,</li>
    <li><a href="https://web.easydns.com/">EasyDNS.com</a> - <strong>Good:</strong> Non-US (Canadain), DNSSEC, IPv6, 99.99 SLA, $15/yr (Recommended to me by several people) <strong>Bad:</strong> No Two factor authentication.</li>
    <li><a href="http://name.com">name.com</a> - <strong>Good</strong>: IPv6, Two factor authentication, Supports exotic TLDs, DNSSEC <strong>Bad</strong>: US-Based (Denver, Colorado)</li>
</ol>
<strong> What registrar do you use? and why? </strong>
