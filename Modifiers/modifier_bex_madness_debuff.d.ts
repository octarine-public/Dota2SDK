// AUTO-GENERATED - do not edit.
/**
 * On a unit Bex's Madness drove mad, for `debuff_duration`: muted and silenced, it attacks an
 * ally by it or, with none, itself (`bex_madness`) - faster, and with a longer reach that has a least
 * range too, unless it is immune to debuffs.
 */
interface modifier_bex_madness_debuff extends StatModifier, IDebuff {
	readonly IsHidden: false
	readonly DebuffModifierName: string
	IsDebuff(): this is IDebuff
	get IsPurgable(): boolean
	get IsPurgeException(): boolean
}
