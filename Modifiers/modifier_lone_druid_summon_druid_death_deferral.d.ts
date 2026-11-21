// AUTO-GENERATED - do not edit.
/**
 * On Lone Druid while his Spirit Bear, its caster, holds Summon Lone Druid: a death of his is put
 * off (`Defers`), keeping him at 1 health (`MIN_HEALTH`), and takes him down instead
 * (`modifier_lone_druid_summon_druid_downed`).
 */
declare class modifier_lone_druid_summon_druid_death_deferral extends Modifier {
	/**
	 * Whether a death of Lone Druid's is put off now: he and the bear alive, neither an illusion nor
	 * a Tempest Double, and he down already or the bear within its attack leash of him
	 * (`lone_druid_spirit_bear.AttackLeashOf`) and not in Wraith King's wraith form.
	 */
	public get Defers(): boolean
	public get IsPurgable(): boolean
}
