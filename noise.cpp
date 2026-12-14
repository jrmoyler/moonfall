#include <FastNoise/FastNoise.h>
#include <cstdio>
int main(){
auto n=FastNoise::New<FastNoise::Perlin>();
float v[65536];
n->GenUniformGrid2D(v,0,0,256,256,3,3,726);
fwrite(v,4,65536,stdout);
}
