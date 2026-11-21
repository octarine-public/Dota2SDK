// AUTO-GENERATED - do not edit.
/**
 * Summon Lone Druid, the Spirit Bear's with Aghanim's Scepter: while the bear lives within its
 * attack leash of Lone Druid, a death of his takes him down instead
 * (`modifier_lone_druid_summon_druid_death_deferral`, `modifier_lone_druid_summon_druid_downed`),
 * his spirit kept by the bear until a cast brings him back with `summon_health_pct` of his health
 * and `summon_mana_pct` of his mana; the bear's death kills him then. It lengthens the bear's leash
 * by `bonus_attack_leash_range` (`lone_druid_spirit_bear.AttackLeashOf`).
 */
declare class lone_druid_spirit_bear_summon_druid extends Ability {
	/** What it adds to the bear's attack leash: `bonus_attack_leash_range`. */
	public get LeashBonus(): number
}
