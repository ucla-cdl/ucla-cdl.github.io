---
layout: default
title: Publications
permalink: /publications/
scripts: [publications]
---
<p class="lead">For each tool, we say what the machine does and what stays with a person. For each study, what we asked and what we found.</p>
<div id="filter" hidden>
<div id="topics" role="group" aria-label="Topic"><button type="button" data-topic="" aria-pressed="true">All</button>
{%- for topic in site.data.topics %}<button type="button" data-topic="{{ topic[0] }}" aria-pressed="false">{{ topic[1] }}</button>{% endfor %}</div>
<input id="find" type="search" aria-label="Search by title, author or venue" placeholder="Title, author or venue">
<p id="count" role="status"></p>
</div>
<div id="papers">
{% bibliography %}
</div>

<h2>Workshops, demos and posters</h2>
<div class="others">
{% bibliography --file others.bib --query @article, @inproceedings --template other_row %}
</div>

<h2>Theses</h2>
<div class="others">
{% bibliography --file others.bib --query @phdthesis --template other_row %}
</div>
<p class="note">* student author, ^ equal contribution</p>
