import { Fade } from "react-awesome-reveal";
import { CgSearch } from "react-icons/cg";
import { GiChefToque, GiCook, GiCookingPot } from "react-icons/gi";

const ChefLevels = () => {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <Fade triggerOnce direction="up">
          <div className="text-center gap-2 justify-center flex items-center text-blue-600 w-full mb-12 text-3xl font-bold">
            <CgSearch /> Find Your Cooking Level
          </div>
        </Fade>

        <div className="grid md:grid-cols-3 gap-8 text-white text-center">
          {/* Starter */}
          <Fade triggerOnce direction="left">
            <div className="bg-green-400 p-8 rounded-2xl shadow-xl hover:scale-105 transition">
              <GiCook className="text-7xl mx-auto mb-4 text-rose-600" />
              <h3 className="text-xl font-semibold mb-2 text-rose-600">Starter Chef</h3>
              <p className="text-sm text-white">
                Learn the basics — from boiling pasta to making simple curries. Perfect for new cooks!
              </p>
            </div>
          </Fade>

          {/* Intermediate */}
          <Fade triggerOnce direction="up">
            <div className="bg-yellow-400 p-8 rounded-2xl shadow-xl hover:scale-105 transition">
              <GiCookingPot className="text-7xl mx-auto mb-4 text-purple-700" />
              <h3 className="text-xl font-semibold mb-2 text-purple-700">Mid-Level Chef</h3>
              <p className="text-sm text-white">
                Take it up a notch — explore advanced seasoning, baking, and multicourse cooking.
              </p>
            </div>
          </Fade>

          {/* Senior */}
          <Fade triggerOnce direction="right">
            <div className="bg-red-400 p-8 rounded-2xl shadow-xl hover:scale-105 transition">
              <GiChefToque className="text-7xl mx-auto mb-4 text-blue-700" />
              <h3 className="text-xl font-semibold mb-2 text-blue-700">Senior Chef</h3>
              <p className="text-sm text-white">
                Master-level skills — gourmet plating, fusion cuisines, and time-saving pro hacks.
              </p>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
};

export default ChefLevels;
