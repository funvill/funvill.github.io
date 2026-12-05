---
title: "Removing the Nofollow link"
date: 2007-06-16 15:17:00
slug: removing-the-nofollow-link
categories:
  - Development
tags:
  - web
  - php
  - ideas
excerpt: "Why the WordPress DoFollow plugin and its public user list make blogs an easy target for comment spammers."
---
<img src="/public/uploads/2007/06/bzlogo.webp" alt="Logo for Bumpzee, a social bookmarking site" align="right" />Back in the day, there was a major problem with people posting garbage comments on blogs or forms so they could get back links to there site. Every time they made a new post they would get anther back link and there ranking would rise.

Then google and yahoo introduced the nofollow link parameter that tells a search engine not to add rank to link in a comments section. Over night all the sites that have been posting garbage on blogs and forms dropped out of the ranking. The level of garbage comments dropped significantly but so did the lagitamit comments too. Since people where not getting any benefit from making a comment people stopped taking the time to leave them.

Then someone came up with the <a href="http://www.semiologic.com/software/dofollow/">Dofollow WordPress plugin</a>  that removed the Nofollow parameter from links in the comment section of sites, presumably to get more people to comment. <span style="font-style: italic">Fight spam not blogs</span>

This would have worked fine if only a small number of people used this plugin and no one knew who used it. But they created <a href="http://www.bumpzee.com/no-nofollow/people/">a list of all the people using the plugin</a>. This list is a spammers paradise, 1000s of blogs with out the NoFollow parameter.  They can make a useless comment on each and every one to get a back link and there ranking will rise.

Also the context value of outgoing links in your posts would drop because there would be so many outgoing links. In other words the value that search engines would give your links that you made in your post that people are commenting about would drop.

The follow plugin seems like a good idea, rewarding people that make good comments. But having a list of people that use the plugin is just asking for trouble.

With this post I can go thou the list of people using the follow plugin and create a comment with a link back to this post, increasing my ranking.

I found out about this plugin from image promoting the <a href="http://www.jonlee.ca/jonleeca-does-follow/">Dofollow plugin on jonlee.ca</a>

<strong>Edit</strong>
While looking around for people to spam this post on I found a post by <a href="http://randaclay.com/archives/a-new-do-follow-plugin-for-trackbacks-only">randaclay.com</a> that talks about a plugin that only removes the <a href="http://www.turkhitbox.com/wordpress-seo/dofollow-trackbacks-plugin.html">no follow link for trackbacks</a>. This is a much better idea, for one it rewards the people that talk about and link to your content. Instead of people who make spam comments.

<img src="/public/uploads/2007/06/utrackback_ifollow.gif" alt="uTrackback iFollow button for the plugin that removes nofollow from trackbacks" />
