// AUTO-GENERATED - do not edit.
/**
 * Paths of the game's images and of those the SDK ships: by short name (`Icons`), or by item,
 * ability, hero, unit, rune or lane role.
 */
declare namespace ImageData {
	/**
	 * Paths of images by short name: the game's own under `panorama/images` (`.vtex_c`), and `.png`
	 * and `.svg` files the SDK ships in its `scripts_files`.
	 */
	const Icons: {
		topbar_mana: string
		/**
		 * Sun Strike's icon under `spellicons/invoker/magus_apex`: what `GetSpellTexture` gives for
		 * `invoker_cataclysm` while the game data defines no such name.
		 */
		invoker_cataclysm: string
		topbar_health: string
		topbar_health_dire: string
		topbar_health_colorblind: string
		buyback_header: string
		buyback_topbar: string
		buyback_topbar_alive: string
		ult_cooldown: string
		buff_outline: string
		ult_no_mana: string
		ult_ready: string
		softedge_circle_sharp: string
		chat_preview_opacity_mask: string
		arrow_gold_dif: string
		arrow_plus_stats_red: string
		softedge_horizontal: string
		/** The same image as `icon_levelup_button_3`. */
		levelup_button_3: string
		levelup_button_5: string
		icon_damage: string
		icon_speed: string
		icon_dota_plus: string
		icon_send_message: string
		/** The same image as `icon_scan_on`. */
		icon_scan: string
		icon_ward: string
		icon_ward_observer: string
		icon_ward_sentry: string
		icon_settings: string
		check_png: string
		icon_brackets: string
		icon_roshan: string
		icon_glyph_small: string
		/** The same image as `icon_scan`. */
		icon_scan_on: string
		icon_glyph_on: string
		/** A status icon, `status_icons/modifier_kill_effect_psd`, not a file under `masks`. */
		kill_mask: string
		dead_icon: string
		gold_large: string
		transfer_arrow_png: string
		tower_radiant: string
		tower_dire: string
		outpost: string
		roshan_timer_roshan: string
		outpost_lose: string
		outpost_captured: string
		hardsupport: string
		softsupport: string
		offlane: string
		midlane: string
		safelane: string
		roshan_slam: string
		roshan_bash: string
		roshans_gift: string
		roshan_halloween_levels: string
		roshan_halloween_angry: string
		gradient_leftright: string
		primary_attribute_strength: string
		primary_attribute_agility: string
		primary_attribute_intelligence: string
		/**
		 * Unlike the strength, agility and intelligence entries, a `mini_` file:
		 * `mini_primary_attribute_icon_all_psd`.
		 */
		primary_attribute_all: string
		/** The attack speed icon `hud/reborn/icon_attack_speed2_psd`. */
		icon_timer: string
		icon_courier: string
		icon_sharedunit: string
		icon_combat_log: string
		empty_slot: string
		magic_resist: string
		ult_ready_blind: string
		arrow_gold_dif_blind: string
		/** `images/panels/item_purchase_bg_psd.png` of the SDK's `scripts_files`. */
		bg_deathsummary: string
		courier_dire: string
		courier_radiant: string
		/** The same image as `levelup_button_3`. */
		icon_levelup_button_3: string
		icon_svg_creep: string
		icon_svg_tower: string
		icon_svg_courier: string
		icon_svg_lock: string
		icon_svg_report: string
		icon_svg_roashan: string
		icon_svg_weather_effects: string
		icon_svg_health: string
		icon_svg_level: string
		icon_svg_charges: string
		icon_svg_duration: string
		icon_svg_hamburger: string
		icon_svg_format_time: string
		icon_svg_fow_time: string
		icon_svg_keyboard: string
		icon_svg_other: string
		icon_close_cross_eye_hidden: string
		chat_arrow_grow: string
		chat_arrow_down: string
		icon_svg_alien: string
		icon_svg_time_fast: string
		icon_svg_tree_alt: string
		icon_svg_teddy_bear: string
		icon_analytics: string
		icon_notification: string
	}
	/**
	 * Path of the icon of the item `name` (`item_blink`): its data's `AbilityData.TexturePath`, or,
	 * for a name the game data does not define, one built under `panorama/images/items` without a
	 * check that the file exists. "" for "".
	 */
	function GetItemTexture(name: string): string
	/**
	 * Path of the icon of the ability `name`: its data's `AbilityData.TexturePath`, or
	 * `panorama/images/hud/facets/innate_icon_png.vtex_c` for one in the innate slot
	 * (`AbilityData.InInnateSlot`) that `AbilityData.ShouldBeDrawable` does not hold. A name the game
	 * data does not define gives `panorama/images/spellicons/<name>_png.vtex_c` unchecked, and
	 * `invoker_cataclysm` gives `Icons.invoker_cataclysm`; "" gives "".
	 */
	function GetSpellTexture(name: string): string
	/**
	 * Path of a tower's picture: `Icons.icon_svg_tower` when `small`, else `Icons.tower_radiant`, for
	 * a tower of either team.
	 */
	function GetTowerTexture(small?: boolean): string
	/**
	 * Path of the picture of the hero `name` (`npc_dota_hero_pudge`) under `panorama/images/heroes`,
	 * or under `heroes/icons` when `small`, unchecked; the small one of
	 * `npc_dota_hero_arc_warden_tempest_double` ships in the SDK's `scripts_files`. "" for "".
	 */
	function GetHeroTexture(name: string, small?: boolean): string
	/**
	 * Path of a courier's picture: `Icons.icon_svg_courier` when `small`, else `Icons.courier_dire`
	 * for `Team.Dire` and `Icons.courier_radiant` for any other team or none.
	 */
	function GetCourierTexture(small?: boolean, team?: Team): string
	/**
	 * Path of a rune's picture the SDK ships, the mini one when `small`. `name` is one of
	 * `arcane`, `bounty`, `doubledamage`, `haste`, `illusion`, `invis`, `regen`, `shield`, `water`
	 * and `xp`, with no mini `water`; any other name gives a path to no file.
	 */
	function GetRuneTexture(name: string, small?: boolean): string
	/**
	 * Path of the picture of `npc_dota_lone_druid_bear`; `GetUnitTexture` gives it to every unit
	 * whose name holds `druid_bear`.
	 */
	function GetBearTexture(): string
	/**
	 * Path of the picture of the unit `name` under `panorama/images/heroes`, unchecked. A name that
	 * starts with `npc_dota_lycan_wolf`, `npc_dota_unit_undying_zombie`,
	 * `npc_dota_necronomicon_archer`, `npc_dota_necronomicon_warrior`, `npc_dota_visage_familiar` or
	 * `npc_dota_furion_treant` gets that prefix's picture, `npc_dota_brewmaster_*` drops its trailing
	 * `_<level>`, and a golden neutral `npc_dota_neutral_*_gold` gets the plain creep's picture
	 * (`*_split_doom` the `*_split`).
	 */
	function GetCreepTexture(name: string): string
	/**
	 * Path of the picture of the unit `unitName`, told by its name: a hero's (`GetHeroTexture`), a
	 * bear's, a courier's (`team` Radiant by default), a tower's, `Icons.roshan_halloween_angry` for
	 * `npc_dota_roshan`, the spell icon for a psionic trap, a Cosmic Horror of Bex and Beastmaster's
	 * Thunderhide, one picture per side for lane creeps and one per kind for eidolons of every level,
	 * Shadow Shaman wards and Warlock golems, else `GetCreepTexture`.
	 * `small` reaches heroes, couriers, towers and lane creeps. Never empty, even for "".
	 */
	function GetUnitTexture(unitName: string, small?: boolean, team?: Team): string
	/**
	 * Path of the role icon of `lane` under `rank_tier_icons/handicap`: `Icons.offlane`,
	 * `Icons.midlane`, `Icons.softsupport` for `SUPPORT`, `Icons.hardsupport` for `HARD_SUPPORT`, and
	 * `Icons.safelane` for `SAFE_LANE` or any value outside `LaneSelection`.
	 */
	function GetRankTexture(lane: LaneSelection): string
}
