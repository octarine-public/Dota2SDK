// AUTO-GENERATED - do not edit.
/**
 * A type of damage, a bit each: `Ability.DamageType` holds one, `Unit.AttackDamageType` gives an
 * attack's, and the damage methods of `Unit` take one. `DAMAGE_TYPE_ALL` is physical, magical
 * and pure together; `DAMAGE_TYPE_ArmorPhysical` is physical.
 */
declare enum DAMAGE_TYPES {
	DAMAGE_TYPE_NONE = 0,
	DAMAGE_TYPE_PHYSICAL = 1,
	DAMAGE_TYPE_ArmorPhysical = 1,
	DAMAGE_TYPE_MAGICAL = 2,
	DAMAGE_TYPE_PURE = 4,
	DAMAGE_TYPE_HP_REMOVAL = 8,
	DAMAGE_TYPE_ABILITY_DEFINED = 16,
	DAMAGE_TYPE_ALL = 7
}
