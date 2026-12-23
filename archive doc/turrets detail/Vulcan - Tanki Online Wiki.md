Damage dealt to a target with one bullet.

| ![](https://en.tankiwiki.com/images/en/thumb/6/6e/Icon_critical_damage.png/30px-Icon_critical_damage.png) | Critical damage (hp) | 90 | 98 | 102 | 106 | 110 | 113 | 116 | 120 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Damage dealt to a target with one shot. Ignores any protection module except for the special "Armadillo" module.

| ![](https://en.tankiwiki.com/images/en/thumb/4/4d/Percentage_logo.png/30px-Percentage_logo.png) | Critical damage chance (%) | 1,6 | 1,6 | 1,6 | 1,6 | 1,6 | 1,6 | 1,6 | 1,6 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The probability with which critical damage will be inflicted on an enemy.

| ![](https://en.tankiwiki.com/images/en/thumb/f/f2/ReloadTime_logo.png/30px-ReloadTime_logo.png) | Reload (ms) | 150 | 136,67 | 130 | 123,33 | 116,67 | 111,67 | 106,67 | 100 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Pause between firing a shot and being ready to fire again.

| ![](https://en.tankiwiki.com/images/en/thumb/4/47/ProjectileSpeed_logo.png/30px-ProjectileSpeed_logo.png) | Initial projectile speed (m/s) | 200 | 226,67 | 240 | 253,33 | 266,67 | 276,67 | 286,67 | 300 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Distance traveled by the projectile in one second at the beginning of the shot.

| ![](https://en.tankiwiki.com/images/en/thumb/4/47/ProjectileSpeed_logo.png/30px-ProjectileSpeed_logo.png) | Final projectile speed (m/s) | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Distance traveled by the projectile in one second after reaching the final distance. The Initial projectile speed is changed linearly before that.

| ![](https://en.tankiwiki.com/images/en/thumb/4/47/ProjectileSpeed_logo.png/30px-ProjectileSpeed_logo.png) | Bullet speed after a ricochet (m/s) | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Maximum projectile speed after ricocheting off a surface.

|  | Projectile acceleration time (s) | 0,5 | 0,5 | 0,5 | 0,5 | 0,5 | 0,5 | 0,5 | 0,5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The time it takes for a projectile to gain maximum speed.

|  | Range of max damage (m) | 60 | 68 | 72 | 76 | 80 | 83 | 86 | 90 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The range at which the turret inflicts the full damage. If the distance to the target is greater, the Damage decreases linearly up to the range of minimum damage.

|  | Range of min damage (m) | 90 | 98 | 102 | 106 | 110 | 113 | 116 | 120 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Range at which the linear damage falloff reaches its limit and a constant minimal damage is dealt.

| ![](https://en.tankiwiki.com/images/en/thumb/9/98/WeakDmg_logo.png/30px-WeakDmg_logo.png) | Weak damage (%) | 25 | 25 | 25 | 25 | 25 | 25 | 25 | 25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Indicates what percentage of damage is inflicted at the minimum damage range.

|  | Enemy highlight range (m) | 120 | 136 | 144 | 152 | 160 | 166 | 172 | 180 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Maximum range at which enemies stay highlighted when aimed at.

|  | Time to overheat (s) | 6 | 6 | 6 | 6 | 6 | 6 | 6 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Amount of time the turret can be shot for without getting self-damage from burning.

|  | Self-heating speed (temp/sec) | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The rate by which the temperature of your tank increases per second after the time to overheat has elapsed.

|  | Temperature limit | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 | 0,25 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Maximum temperature, up to which the tank can be heated by shooting while the turret is overheated. The bigger the value of the parameter, the longer the tank cools down after heating without getting damaged from burning.

|  | Barrels rotating time (s) | 0,1 | 0,1 | 0,1 | 0,1 | 0,1 | 0,1 | 0,1 | 0,1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Amount of time between the press of the firing button and the start of firing.

|  | Barrels stopping time (s) | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Amount of time it takes to stop spinning the barrels.

|  | Turret rotation slowdown (%) | 50 | 50 | 50 | 50 | 50 | 50 | 50 | 50 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The percentage by which the turret rotation speed is reduced when firing.

|  | Gyroscopic effect (%) | 50 | 50 | 50 | 50 | 50 | 50 | 50 | 50 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The ability of the gyroscope to prevent the sight from being knocked off.

|  | Projectile radius (m) | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Distance from the center of the bullet to its end. Damage is dealt if the bullet flies by the target no further away than this distance.

|  | Maximum number of ricochets | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Maximum number of times a projectile can ricochet off a surface.

|  | Minimum ricochet angle (angle) | 60 | 60 | 60 | 60 | 60 | 60 | 60 | 60 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Minimal angle at which the projectile can bounce off a surface.

| ![](https://en.tankiwiki.com/images/en/thumb/4/47/ProjectileSpeed_logo.png/30px-ProjectileSpeed_logo.png) | Projectile force (cond. units) | 0,1 | 0,13 | 0,14 | 0,15 | 0,17 | 0,18 | 0,19 | 0,2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Physical projectile impact to the target that pushes the tank from its position.

|  | Recoil (cond. units) | 0,02 | 0,028 | 0,032 | 0,036 | 0,04 | 0,043 | 0,046 | 0,05 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Physical impact of the turret on its own hull when shooting.

| ![](https://en.tankiwiki.com/images/en/thumb/e/ea/RotationSpeed_logo.png/30px-RotationSpeed_logo.png) | Turning speed (deg/s) | 70 | 83,33 | 90 | 96,67 | 103,33 | 108,33 | 113,33 | 120 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Maximum speed with which the turret can turn.

|  | Turning acceleration (deg/s²) | 70 | 83,33 | 90 | 96,67 | 103,33 | 108,33 | 113,33 | 120 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

The acceleration with which the turret accelerates to its maximum turning speed.

|  | Upward autoaim (deg) | 45 | 45 | 45 | 45 | 45 | 45 | 45 | 45 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Degree of automatic aiming on the target that is higher than the plane of turret aiming

|  | Downward autoaim (deg) | 12 | 12 | 12 | 12 | 12 | 12 | 12 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Degree of automatic aiming on the target that is lower than the plane of turret aiming.

|  | Horizontal autoaim (deg) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

Degree of automatic aiming on the target that is to the left or right of the vertical plane of turret aiming.

---

Clipped from [https://en.tankiwiki.com/Vulcan](https://en.tankiwiki.com/Vulcan)