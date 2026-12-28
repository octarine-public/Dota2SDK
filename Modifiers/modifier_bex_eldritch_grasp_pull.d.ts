// AUTO-GENERATED - do not edit.
/** On an enemy Eldritch Grasp pulls in, till it arrives: the pull's damage lands then. */
interface modifier_bex_eldritch_grasp_pull extends Modifier {
	/** One blow of `pull_damage` as its parent arrives by its caster (`bex_eldritch_grasp.PullTime`). */
	DamageOverTime(out: DamageTicks, level: number): boolean
	get IsPurgable(): boolean
	get IsStunDebuff(): boolean
}
