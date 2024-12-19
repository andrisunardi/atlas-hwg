<script setup>
const openVideo = ref(false)
</script>

<template>
  <div class="col-md-6">
    <div>
      <div class="mb-5">
        <h2 class="career-heading">Job Interview</h2>
        <div
          v-if="!openVideo"
          @click="() => (openVideo = true)"
          class="career-video-poster mb-3"
        >
          <AntiImage
            src="/img/career/video-poster.jpg"
            className="img-poster"
            alt="poster"
          />
          <img src="/img/career/play.svg" class="btn-play" alt="play button" />
        </div>
        <AntiVideo
          v-else
          :controls="true"
          :autoPlay="true"
          :muted="false"
          :loop="false"
          className="career-video"
          videoSrc="/video/dummy/video_cover-1.mp4"
        />
        <p class="mb-0">
          The Social Media Coordinator will manage and execute social media
          strategies to enhance the online presence and engagement of Atlas
          Beach Club Bali. The ideal candidate will have a creative eye, a
          passion for social media, and experience in crafting engaging content
          that reflects our brand.
        </p>
      </div>
      <div class="mb-5">
        <h2 class="career-heading">Job Interview</h2>
        <ul class="career-list">
          <li>
            Develop, implement, and manage social media content calendars across
            platforms (Instagram, Facebook, TikTok, Twitter, etc.).
          </li>
          <li>
            Create engaging, on-brand content, including photos, videos, and
            written posts, to showcase the unique experiences offered at Atlas
            Beach Club.
          </li>
          <li>
            Monitor and engage with followers, respond to comments and messages
            in a timely and professional manner.
          </li>
          <li>
            Collaborate with the marketing and events teams to promote special
            events, partnerships, and seasonal campaigns.
          </li>
          <li>
            Analyze social media metrics to track performance and optimize
            content strategies.
          </li>
          <li>
            Stay updated on the latest social media trends and tools, and
            suggest innovative ideas to boost engagement and visibility.
          </li>
          <li>
            Assist with on-site content creation, capturing live experiences,
            and promoting real-time updates.
          </li>
          <li>
            Coordinate with photographers, influencers, and other collaborators
            to create compelling content.
          </li>
        </ul>
      </div>
      <div class="mb-5">
        <h2 class="career-heading">Qualification</h2>
        <ul class="career-list">
          <li>
            Minimum 2 years of experience in social media management, content
            creation, or a related role.
          </li>
          <li>
            Strong understanding of social media platforms and best practices
            for engagement.
          </li>
          <li>Excellent written and verbal communication skills.</li>
          <li>Creative thinking and a keen eye for design and visuals.</li>
          <li>
            Experience with social media analytics tools and the ability to
            derive actionable insights.
          </li>
          <li>
            Familiarity with photo and video editing software (e.g., Adobe
            Creative Suite, Canva) is a plus.
          </li>
          <li>
            Ability to work flexible hours, including weekends and events, as
            needed.
          </li>
          <li>
            Passion for hospitality, lifestyle, and the vibrant culture of Bali.
          </li>
        </ul>
      </div>
      <div>
        <h2 class="career-heading">What We Offer</h2>
        <ul class="career-list">
          <li>
            A dynamic work environment at one of Bali's premier destinations.
          </li>
          <li>Opportunities for professional growth and development.</li>
          <li>Competitive salary and benefits.</li>
        </ul>
      </div>
    </div>
  </div>
</template>
