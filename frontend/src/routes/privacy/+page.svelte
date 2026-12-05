<script lang="ts">
	import { onMount } from 'svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
 const chapters = [
 {id:'web',name:'Web'},{id:'ios',name:'iOS'},{id:'collection',name:'Data collection'},{id:'children',name:'Children'},
 {id:'security',name:'Security'},{id:'changes',name:'Policy changes'},{id:'contact',name:'Contact'},{id:'rights',name:'Your rights'}
 ];
 let current=$state('');
 onMount(()=>{
  const sections=chapters.map(({id})=>document.getElementById(id)!);
  let frame=0;
  function measure(){
   frame=0;
   const top=(document.getElementById('topbar')?.offsetHeight ?? 0)+60;
   current=sections.filter(el=>el.getBoundingClientRect().top<=top).at(-1)?.id ?? '';
  }
  function scroll(){if(!frame)frame=requestAnimationFrame(measure)}
  measure();window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',scroll);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll)};
 });
</script>

<SeoHead
	title="Privacy Policy — Ukodus"
	description="How Ukodus handles saved games, player IDs, leaderboard submissions, and optional Apple services on web and iOS."
	url="https://ukodus.now/privacy/"
	image="https://ukodus.now/assets/share/privacy.jpg"
	imageAlt="Ukodus privacy policy for the web and iOS apps."
/>

<main id="main-content" tabindex="-1" class="wrap privacy study-main">
	<section class="privacy-head">
		<h1 class="reader-title">Privacy <em>Policy</em></h1>
		<p><strong>Last updated:</strong> February 14, 2026</p>
		<p>
			Ukodus is a Sudoku puzzle game developed by Patrick Deutsch. This
			privacy policy explains how we handle your information across the web
			app at <a href="https://ukodus.now">ukodus.now</a> and the iOS app.
		</p>
	</section>

	<div class="policy-layout"><nav aria-label="Privacy policy sections">{#each chapters as chapter}<a href={'#'+chapter.id} aria-current={current===chapter.id?'location':undefined}>{chapter.name}</a>{/each}</nav><div class="policy-body"><section class="section" id="web">
		<h2>Web Version</h2>
		<p>When playing on <a href="https://ukodus.now/play/">ukodus.now</a>, the following applies:</p>
		<div class="grid">
			<div class="card">
				<h3>Anonymous Gameplay Data</h3>
				<p>Game results&mdash;puzzle data, solve time, mistakes, and hints used&mdash;are submitted to the server for leaderboard and puzzle analytics. No personal information is attached.</p>
			</div>
			<div class="card">
				<h3>Player ID</h3>
				<p>A randomly generated player ID is stored in your browser's localStorage. It is never linked to your identity, email, or any account. No sign-up is required.</p>
			</div>
			<div class="card">
				<h3>Move Log</h3>
				<p>Move actions are recorded with timestamps for anti-cheat verification. This data is used solely to validate leaderboard submissions.</p>
			</div>
			<div class="card">
				<h3>No Accounts Needed</h3>
				<p>You can play, compete on the leaderboard, and share puzzles without creating an account. Everything works anonymously.</p>
			</div>
		</div>
	</section>

	<section class="section" id="ios">
		<h2>iOS App</h2>
		<p>All game data in the iOS app is stored <strong>locally on your device</strong>: game progress, saved games, statistics, and preferences.</p>
		<div class="grid">
			<div class="card">
				<h3>Apple Game Center</h3>
				<p>If you choose to sign in to Game Center, your scores may appear on leaderboards and achievements sync with your Game Center account. This data is managed by Apple according to their privacy policy.</p>
			</div>
			<div class="card">
				<h3>Apple iCloud</h3>
				<p>If you enable iCloud sync, game progress syncs across your Apple devices. Data is stored in your personal iCloud account, managed by Apple according to their privacy policy.</p>
			</div>
		</div>
	</section>

	<section class="section" id="collection">
		<h2>What We Do NOT Collect</h2>
		<p>Ukodus does not collect any of the following, on any platform:</p>
		<div class="grid">
			<div class="card">
				<h3>No Personal Info</h3>
				<p>No names, email addresses, phone numbers, or contact information of any kind.</p>
			</div>
			<div class="card">
				<h3>No Location Data</h3>
				<p>We never request or store your geographic location, IP-based geolocation, or any location identifiers.</p>
			</div>
			<div class="card">
				<h3>No Ads or Trackers</h3>
				<p>No advertising networks, no tracking pixels, no analytics SDKs, no advertising identifiers (IDFA). Zero third-party services.</p>
			</div>
		</div>
	</section>

	<section class="section" id="children">
		<h2>Children's Privacy</h2>
		<p>Ukodus does not collect personal information from anyone, including children under 13 years of age. The app contains no user-generated content, social features, or in-app purchases.</p>
	</section>

	<section class="section" id="security">
		<h2>Data Security</h2>
		<p>All local data is protected by your device's built-in security measures. Web gameplay data is transmitted over HTTPS. iCloud data is protected by Apple's security infrastructure. We do not store passwords or sensitive credentials because no accounts exist.</p>
	</section>

	<section class="section" id="changes">
		<h2>Changes to This Policy</h2>
		<p>We may update this privacy policy from time to time. Any changes will be reflected with a new "Last updated" date at the top of this page.</p>
	</section>

	<section class="section" id="contact">
		<h2>Contact</h2>
		<p>If you have questions about this privacy policy, please contact:</p>
		<p><strong>Patrick Deutsch</strong><br />GitHub: <a href="https://github.com/kcirtapfromspace">@kcirtapfromspace</a></p>
	</section>

	<section class="section" id="rights">
		<h2>Your Rights</h2>
		<p>You can delete all app data at any time by:</p>
		<div class="grid">
			<div class="card">
				<h3>Delete the App</h3>
				<p>Removing the iOS app from your device deletes all locally stored game data, statistics, and preferences.</p>
			</div>
			<div class="card">
				<h3>Reset Statistics</h3>
				<p>Use the "Reset Statistics" option in Settings to clear your play history while keeping the app installed.</p>
			</div>
			<div class="card">
				<h3>Clear Browser Data</h3>
				<p>For the web version, clear your browser's localStorage for ukodus.now to remove your anonymous player ID and saved game state.</p>
			</div>
		</div>
	</section>
</div></div></main>

<style>
 .privacy-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.8fr);gap:7px clamp(20px,6vw,90px);align-items:end;border-block:1px solid var(--border);padding-block:clamp(25px,4vw,66px)}
 .privacy-head h1{grid-row:1/3;margin:0}.privacy-head p{margin:0;color:var(--muted);font:400 16px/1.6 var(--sans)}.privacy-head p:first-of-type{font:12px var(--mono)}
 .policy-layout{display:grid;grid-template-columns:minmax(135px,.34fr) minmax(0,1fr);gap:clamp(24px,6vw,92px);padding-top:28px}
 nav{position:sticky;top:92px;align-self:start;display:grid}nav a{border-bottom:1px solid var(--border);padding:11px 2px;font:550 14px var(--sans);color:var(--ink)}
 .policy-body section:first-child{margin-top:0}.policy-body .grid{display:block}.policy-body .card{display:grid;grid-template-columns:minmax(125px,.5fr) 1fr;gap:16px}.policy-body .card h3{font-size:17px}.policy-body .section:target h2{color:var(--accent)}
 @media(max-width:760px){.privacy-head,.policy-layout{grid-template-columns:1fr}.privacy-head h1{grid-row:auto;margin-bottom:13px}.policy-layout{padding-top:12px;gap:18px}nav{position:static;display:flex;flex-wrap:wrap;gap:0 12px}nav a{font-size:13px}.policy-body .card{display:block}}
 nav a[aria-current]{color:var(--accent);box-shadow:inset 3px 0 var(--accent);padding-left:10px;background:var(--accent-soft)}@media(max-width:760px){nav a[aria-current]{padding-left:2px;box-shadow:inset 0 -2px var(--accent)}}
</style>
