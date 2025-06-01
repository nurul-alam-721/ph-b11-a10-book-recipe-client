import { Fade } from "react-awesome-reveal";
import {
  GiCookingPot,
  GiKnifeFork,
  GiSaltShaker,
  GiWoodBeam,
  GiMeat,
  GiHerbsBundle,
} from "react-icons/gi";

export default function TipsHacks() {
  return (
    <section className="py-12 px-6 text-gray-800">
      <div className="max-w-6xl mx-auto">
        <Fade triggerOnce direction="up">
          <div className="text-center gap-2 justify-center flex items-center text-blue-500 w-full mb-12 text-3xl font-bold">
            👨‍🍳 Smart Kitchen Hacks
          </div>
        </Fade>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Fade triggerOnce direction="up" cascade>
            <div className="bg-pink-200 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition duration-300">
              <GiCookingPot className="text-7xl mx-auto text-pink-600" />
              <p className="text-sm text-gray-800 mt-4">
                Preheat your pan properly to ensure food cooks evenly and doesn't stick.
              </p>
            </div>
          </Fade>

          <Fade triggerOnce direction="up" cascade>
            <div className="bg-yellow-300 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition duration-300">
              <GiKnifeFork className="text-7xl mx-auto text-yellow-600" />
              <p className="text-sm text-gray-800 mt-4">
                Use sharp knives and forks to prep ingredients faster and safely.
              </p>
            </div>
          </Fade>

          <Fade triggerOnce direction="up" cascade>
            <div className="bg-teal-300 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition duration-300">
              <GiSaltShaker className="text-7xl mx-auto text-teal-600" />
              <p className="text-sm text-gray-800 mt-4">
                Season boiling water with salt for better tasting pasta and veggies.
              </p>
            </div>
          </Fade>

          <Fade triggerOnce direction="up" cascade>
            <div className="bg-purple-300 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition duration-300">
              <GiWoodBeam className="text-7xl mx-auto text-purple-600" />
              <p className="text-sm text-gray-800 mt-4">
                Stabilize your cutting board with a damp cloth to chop safely and accurately.
              </p>
            </div>
          </Fade>

          <Fade triggerOnce direction="up" cascade>
            <div className="bg-rose-300 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition duration-300">
              <GiMeat className="text-7xl mx-auto text-rose-600" />
              <p className="text-sm text-gray-800 mt-4">
                Let cooked meat rest before slicing for juicier, more flavorful results.
              </p>
            </div>
          </Fade>

          <Fade triggerOnce direction="up" cascade>
            <div className="bg-indigo-300 rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl transition duration-300">
              <GiHerbsBundle className="text-7xl mx-auto text-indigo-600" />
              <p className="text-sm text-gray-800 mt-4">
                Freeze fresh herbs in olive oil cubes for convenient, flavorful cooking.
              </p>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}
