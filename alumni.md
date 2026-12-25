---
layout: default
title: Alumni
permalink: /alumni/
---
{% assign graduates = site.data.people | where: "role", "alum" %}
{% if graduates.size > 0 %}
<h2>Lab graduates</h2>
{% include past_people.html people=graduates %}
{% endif %}
{% assign mentees = site.data.people | where: "role", "mentee" %}
<h2>Past student mentees</h2>
<p>Students at other universities who worked with Eunice on a paper.</p>
{% include past_people.html people=mentees %}
