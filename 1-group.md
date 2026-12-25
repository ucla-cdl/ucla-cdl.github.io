---
layout: default
title: People
permalink: /group/
---
{% for role in site.roles %}{% assign people = site.data.people | where: "role", role.key %}{% if people.size > 0 %}
<h2>{{ role.name }}</h2>
<ul class="people {{ role.key }}">
{%- for person in people %}
<li>{% include face.html person=person %}<div><h3>{% if person.website %}<a href="{{ person.website }}">{{ person.display_name }}</a>{% else %}{{ person.display_name }}{% endif %}</h3>{% if person.title %}<p class="role">{{ person.title }}</p>{% endif %}<p>{{ person.interests }}</p>{% include person_papers.html person=person %}</div></li>
{%- endfor %}
</ul>
{% endif %}{% endfor %}

<h2>Collaborators</h2>
<ul class="columns">
{%- for friend in site.data.collaborators %}
<li><a href="{{ friend.website }}">{{ friend.name }}</a></li>
{%- endfor %}
</ul>

## Values

<div class="values" markdown="1">
<div markdown="1">
### We strive for purposeful excellence.

Excellence is engaging in the following process:

- We reflect on our intentions and articulate a purpose.
- We develop actions and habits aligned with this purpose and practice them consistently.
- We explore beyond our comfort zone.
- This leads to growth, learning, and discovery of “truth.”
- We refine our purpose based on these.
</div>
<div markdown="1">
### We build mutually beneficial relationships and collaborations.

- We start from a place of believing in the best intentions of others.
- This opens us up to seeking diverse perspectives, understanding each other, and collaborating creatively and productively.
- In turn, these experiences increase trust in a positive feedback loop.
</div>
<div markdown="1">
### We orient towards joy.

- We learn from failures and look for takeaways in negative experiences.
- We use joy as a compass to guide our actions (informs our purpose) and a key form of feedback.
</div>
</div>
